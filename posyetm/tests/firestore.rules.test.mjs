// Run: npm run test:rules (needs Java 25+)
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} from '@firebase/rules-unit-testing';
import {
  doc, getDoc, setDoc, updateDoc, deleteDoc, getDocs, collection, collectionGroup,
  query, where, runTransaction,
} from 'firebase/firestore';

let env, anon, mallory, alice, boss;
const acct = (uid, companyCode = 'COMP-A') => ({ uid, companyCode, username: uid });
const A = 'Company/COMP-A';

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-pos',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
  anon = env.unauthenticatedContext().firestore();
  mallory = env.authenticatedContext('mallory', { email: 'xadmin@posystem.com' }).firestore();
  alice = env.authenticatedContext('alice').firestore();
  boss = env.authenticatedContext('boss').firestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'users/boss'), { role: 'admin' });
    await setDoc(doc(db, A), { name: 'A' });
    await setDoc(doc(db, `${A}/Account/alice`), acct('alice'));
    await setDoc(doc(db, `${A}/Account/alice/Products/Drinks/products/p1`), { stock: 5, price: 10 });
  });
});

after(() => env.cleanup());

test('nobody can make themselves admin', async () => {
  await assertFails(setDoc(doc(mallory, 'users/mallory'), { role: 'admin' }));
  await assertFails(setDoc(doc(mallory, 'users/alice'), { role: 'admin' }));
  await assertFails(setDoc(doc(mallory, 'Company/EVIL'), { name: 'x' }));
  await assertSucceeds(setDoc(doc(boss, 'users/alice2'), { role: 'admin' }));
});

test('accounts and companies cannot be dumped', async () => {
  await assertFails(getDoc(doc(anon, `${A}/Account/alice`)));
  await assertFails(getDocs(collection(anon, `${A}/Account`)));
  await assertFails(getDocs(collectionGroup(mallory, 'Account')));
  await assertFails(getDocs(collection(anon, 'Company')));
  await assertFails(getDocs(collection(mallory, 'Company')));
  await assertSucceeds(getDoc(doc(anon, A)));
});

test('registration and login lookup still work', async () => {
  const carl = env.authenticatedContext('carl').firestore();
  await assertFails(setDoc(doc(carl, 'Company/NOPE/Account/carl'), acct('carl', 'NOPE')));
  await assertFails(setDoc(doc(carl, `${A}/Account/carl`), acct('carl', 'COMP-B')));
  await assertSucceeds(setDoc(doc(carl, `${A}/Account/carl`), acct('carl')));
  await assertFails(updateDoc(doc(carl, `${A}/Account/carl`), { companyCode: 'COMP-B' }));
  await assertSucceeds(getDocs(query(collectionGroup(carl, 'Account'), where('uid', '==', 'carl'))));
  await assertSucceeds(getDoc(doc(carl, 'users/carl')));
});

test('outsiders cannot read or change another account', async () => {
  const product = `${A}/Account/alice/Products/Drinks/products/p1`;
  await assertFails(getDoc(doc(mallory, product)));
  await assertFails(updateDoc(doc(mallory, product), { price: 0 }));
  await assertFails(setDoc(doc(mallory, 'products/x'), { price: 0 }));
  await assertFails(setDoc(doc(mallory, 'transactions/x'), { amount: 1 }));
});

test('cashier can sell but cannot rewrite or fake sales', async () => {
  const product = doc(alice, `${A}/Account/alice/Products/Drinks/products/p1`);
  const sale = doc(alice, `${A}/Account/alice/Transactions/t1`);
  await assertSucceeds(runTransaction(alice, async (tx) => {
    const snap = await tx.get(product);
    tx.update(product, { stock: snap.data().stock - 1 });
    tx.set(sale, { amount: 10 });
  }));
  await assertSucceeds(getDocs(collection(alice, `${A}/Account/alice/Transactions`)));
  await assertFails(updateDoc(sale, { amount: 1 }));
  await assertFails(deleteDoc(sale));
  await assertFails(setDoc(doc(alice, `${A}/Account/alice/Transactions/t2`), { amount: -5 }));
});
