import styles from './DayStory.module.css';

// Sample figures for illustration only.
const HISTORY = [
  ['Delivery', '+24'],
  ['Sale', '−3'],
  ['Damaged', '−1'],
];
const LOW = [
  ['Bath soap', 3],
  ['Soda 1.5 L', 6],
  ['Cooking oil', 4],
];
const FULL_SHELF = 24;

const card = `${styles.card} grid min-h-[26rem] content-between gap-8 rounded-[2rem] p-7 shadow-[0_-16px_32px_-16px_rgba(0,0,0,0.5)] md:grid-cols-2 md:content-normal md:items-center md:p-12 [@media(min-height:40rem)]:sticky`;
const title = 'font-[family-name:var(--font-display)] text-4xl font-black uppercase leading-none text-balance md:text-5xl';
const body = 'mt-3 max-w-sm text-lg leading-relaxed text-pretty';

// Each column holds 0-9 and rolls up to its digit as the card scrolls in.
function RollingTotal({ value }) {
  let place = 0;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="flex leading-none">
        {[...value].map((char, i) =>
          /\d/.test(char) ? (
            <span key={i} className="h-[1em] overflow-clip">
              <span
                className={`${styles.digit} flex flex-col`}
                style={{ '--i': place++, translate: `0 -${char}em` }}
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <span key={n} className="h-[1em]">
                    {n}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{char}</span>
          ),
        )}
      </span>
    </>
  );
}

export default function DayStory() {
  return (
    <ol className={`${styles.story} mt-12 space-y-8`}>
      <li className={`${card} bg-pos-sun text-pos-ink`} style={{ '--i': 0 }}>
        <div>
          <h3 className={title}>Every count has a reason</h3>
          <p className={body}>Stock in and out is kept with its history, so a short count has an answer.</p>
        </div>
        <ul aria-label="Sample stock history" className="space-y-3 text-lg tabular-nums">
          {HISTORY.map(([reason, qty], i) => (
            <li key={reason} className={`${styles.row} flex justify-between rounded-2xl bg-white px-5 py-4`} style={{ '--i': i }}>
              <span className="font-medium">{reason}</span>
              <span className="font-semibold">{qty}</span>
            </li>
          ))}
        </ul>
      </li>

      <li className={`${card} bg-white text-pos-ink`} style={{ '--i': 1 }}>
        <div>
          <h3 className={title}>Know what to restock</h3>
          <p className={body}>
            Set a reorder point per product and see the ones that need attention before the shelf is empty.
          </p>
        </div>
        <ul aria-label="Sample low stock list" className="space-y-3">
          {LOW.map(([name, left]) => (
            <li key={name} className="rounded-2xl bg-pos-shelf px-5 py-4">
              <span className="flex justify-between text-lg">
                <span className="font-medium">{name}</span>
                <span className="font-semibold tabular-nums text-pos-low-text">{left} left</span>
              </span>
              <span aria-hidden="true" className="mt-2 block h-2 overflow-clip rounded-full bg-white">
                <span
                  className={`${styles.drain} block h-full origin-left bg-pos-low`}
                  style={{ scale: `${left / FULL_SHELF} 1` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </li>

      <li className={`${card} bg-pos-blue text-white`} style={{ '--i': 2 }}>
        <div>
          <h3 className={title}>Close the day in minutes</h3>
          <p className={`${body} text-blue-100`}>Daily sales and the Z-report are ready from what you already rang up.</p>
        </div>
        <dl aria-label="Sample Z-report" className="text-lg tabular-nums">
          <div>
            <dt className="text-blue-100">Total sales</dt>
            <dd className={`${styles.total} mt-1 text-6xl font-semibold tracking-tight text-pos-sun md:text-7xl`}>
              <RollingTotal value="₱6,480" />
            </dd>
          </div>
          {[
            ['Transactions', '42'],
            ['Cash sales', '₱6,480'],
          ].map(([label, value], i) => (
            <div key={label} className={`${styles.row} mt-4 flex justify-between border-t border-white/25 pt-4`} style={{ '--i': i }}>
              <dt>{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </li>
    </ol>
  );
}
