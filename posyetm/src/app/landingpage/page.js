import Link from 'next/link';
import Image from 'next/image';
import { Big_Shoulders } from 'next/font/google';
import CounterDemo from './CounterDemo';
import DayStory from './DayStory';

const display = Big_Shoulders({ subsets: ['latin'], weight: ['800', '900'], variable: '--font-display' });

export const metadata = {
  title: 'POSystem: point of sale for your store',
  description: 'Ring up sales, track stock and close the day with one point of sale system.',
};

const FEATURES = [
  {
    title: 'Checkout',
    items: [
      ['Barcode and SKU entry', 'Scan or type a code and the item goes into the cart.'],
      ['Product tiles', 'Browse by category and tap to add.'],
      ['Quantity controls', 'Change how many without scanning again.'],
      ['Receipt download', 'Checkout saves the sale and downloads a receipt file.'],
    ],
  },
  {
    title: 'Inventory',
    items: [
      ['Product records', 'Barcode, supplier, cost, unit, reorder point and image.'],
      ['Stock in and out', 'Each movement keeps its reason and history.'],
      ['Stock take', 'Count the shelves and correct the record.'],
      ['Bulk price changes', 'Raise or lower prices by a percentage.'],
      ['CSV export', 'Take your product list into a spreadsheet.'],
    ],
  },
  {
    title: 'Reports',
    items: [
      ['Daily sales and Z-report', 'Close the day with the totals in front of you.'],
      ['Sales by item and category', 'See what actually moves.'],
      ['Inventory valuation', 'Know what the stock on hand is worth.'],
      ['Profit margin', 'Compare what you paid with what you charge.'],
    ],
  },
];

const FAQ = [
  ['What do I need to register?', 'A company code. Your account is created under that company.'],
  [
    'Can I use a barcode scanner?',
    'Yes. You can add items by scanning or typing a barcode or SKU, or search by name.',
  ],
  ['Which payments does it record?', 'Checkout currently records sales as cash.'],
  [
    'What happens to stock after a sale?',
    'The quantities sold are deducted from your inventory when you check out.',
  ],
];

const STEPS = [
  ['Register', 'Use your company code to create your account.'],
  ['Add your products', 'Enter prices, stock on hand and reorder points.'],
  ['Ring up a sale', 'Scan, search or tap, then check out.'],
];

// Bar widths for the drawn barcode.
const BARS = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3];

const CREDITS = [
  [
    'Store counter photo',
    'MarvinBikolano',
    'https://commons.wikimedia.org/wiki/File:Sari-sari_store_in_baao.JPG',
  ],
  [
    'Roadside stores photo',
    'Øyvind Holmstad',
    'https://commons.wikimedia.org/wiki/File:Cebu_Inland_Mountains_2017_shopping.jpg',
  ],
];

const focus = 'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pos-sun';
const focusLight = 'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pos-blue';
const wrap = 'mx-auto max-w-6xl px-5 sm:px-6';
const sign = 'font-[family-name:var(--font-display)] font-black uppercase';
const h2 = `${sign} text-[clamp(2.75rem,1.8rem+3.6vw,4.5rem)] leading-[0.92] text-balance`;
const navLink = `inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold hover:bg-white/15 ${focus}`;
const button = `inline-flex min-h-13 items-center rounded-xl px-7 font-semibold transition duration-150 ease-out active:scale-[0.97] motion-reduce:active:scale-100 ${focus}`;
const yellowButton = `${button} bg-pos-sun text-pos-ink hover:bg-pos-sun-hover`;
const tile = 'flex h-72 flex-col justify-center overflow-clip rounded-3xl p-6';

function Tile({ title, text, children }) {
  return (
    <li>
      {children}
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-1 leading-relaxed text-pretty text-pos-muted">{text}</p>
    </li>
  );
}

export default function LandingPage() {
  return (
    <div className={`${display.variable} min-h-screen bg-pos-shelf font-sans text-pos-ink selection:bg-pos-low selection:text-white`}>
      <a
        href="#main"
        className={`absolute left-3 top-3 z-20 -translate-y-24 rounded-lg bg-white px-4 py-3 font-semibold text-pos-ink focus:translate-y-0 ${focusLight}`}
      >
        Skip to content
      </a>
      <header className="absolute inset-x-0 top-0 z-10 text-white">
        <div className={`${wrap} flex items-center justify-between gap-2 py-4`}>
          <span className={`${sign} text-3xl`}>POSystem</span>
          <nav aria-label="Account" className="flex items-center gap-1">
            <Link href="/auth/login" prefetch={false} className={navLink}>
              Sign in
            </Link>
            <Link
              href="/auth/register"
              prefetch={false}
              className={`ml-1 inline-flex min-h-11 items-center rounded-lg bg-white px-5 text-sm font-semibold text-pos-ink hover:bg-pos-sun ${focus}`}
            >
              Register
            </Link>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="relative isolate flex min-h-[min(46rem,100svh)] items-end bg-pos-ink text-white">
          <Image
            src="/landing/store-counter.jpg"
            alt="A neighbourhood store counter at dusk, with sacks of rice under painted price signs"
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/60 to-black/40" />
          <div className={`${wrap} w-full pt-28 pb-14 sm:pb-20`}>
            <h1 className={`${sign} max-w-4xl text-[clamp(3.5rem,1.5rem+8vw,6rem)] leading-[0.88] text-balance`}>
              Ring it up. The stock counts itself.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty">
              A point of sale for sari-sari stores and mini groceries. Counter, stockroom and end-of-day report in one
              place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/auth/register" prefetch={false} className={yellowButton}>
                Register your store
              </Link>
              <a href="#try" className={`${button} border-2 border-white hover:bg-white hover:text-pos-ink`}>
                Try a sale
              </a>
            </div>
            <p className="mt-3 text-sm text-zinc-200">You need a company code to register.</p>
          </div>
        </section>

        <nav aria-label="On this page" className="bg-pos-sun">
          <ul className={`${wrap} grid grid-cols-2 gap-x-2 py-2 font-semibold sm:flex`}>
            {[
              ['#try', 'Try a sale'],
              ['#day', 'A busy day'],
              ['#features', 'What is inside'],
              ['#faq', 'Questions'],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className={`inline-flex min-h-11 items-center rounded-lg px-3 hover:bg-pos-ink hover:text-white ${focusLight}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section className={`${wrap} py-20 sm:py-24`}>
          <div className="grid items-end gap-5 md:grid-cols-[1.4fr_1fr]">
            <h2 className={h2}>One system, counter to stockroom</h2>
            <p className="text-lg leading-relaxed text-pretty text-pos-muted">
              Sales, stock and reports sit in the same place, so the numbers agree and nothing gets copied into a
              notebook.
            </p>
          </div>
          <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            <Tile title="Scan, search or tap" text="Add items by barcode or SKU, by name, or from category tabs.">
              <div aria-hidden="true" className={`${tile} items-center bg-pos-ink`}>
                <div className="relative flex h-28 items-stretch gap-[3px] rounded-2xl bg-white p-4">
                  {BARS.map((width, i) => (
                    <span key={i} className="bg-pos-ink" style={{ width: width * 2 }} />
                  ))}
                  <span className="absolute inset-x-[-0.75rem] top-1/2 h-1 bg-pos-sun" />
                </div>
              </div>
            </Tile>
            <Tile title="Stock that updates itself" text="Checkout takes the sold items off, and the cart stops at what you have.">
              <div aria-hidden="true" className={`${tile} items-center bg-pos-sun`}>
                <div className="-rotate-3 rounded-xl bg-white px-8 py-4 text-center">
                  <p className="font-semibold">3-in-1 coffee</p>
                  <p className={`${sign} text-8xl leading-none`}>45</p>
                  <p className="text-sm text-pos-muted">was 48, sold 3</p>
                </div>
              </div>
            </Tile>
            <Tile title="Low stock and expiry" text="The dashboard lists what is running low or expiring within 30 days.">
              <div aria-hidden="true" className={`${tile} items-center bg-pos-blue text-center text-white`}>
                <p className={`${sign} text-[9rem] leading-[0.85] text-pos-sun`}>3</p>
                <p className="mt-2 text-lg font-semibold">Bath soap left</p>
              </div>
            </Tile>
            <Tile title="Receipts you can reopen" text="Find any past transaction and download its receipt again.">
              <div aria-hidden="true" className={`${tile} items-center bg-white`}>
                <div className="w-full max-w-44 text-sm tabular-nums">
                  {[
                    ['2 × Rice 1 kg', '₱116'],
                    ['3 × 3-in-1 coffee', '₱36'],
                    ['1 × Sardines', '₱27'],
                  ].map(([item, price]) => (
                    <p key={item} className="flex justify-between py-1">
                      <span>{item}</span>
                      <span>{price}</span>
                    </p>
                  ))}
                  <p className={`${sign} mt-3 flex justify-between border-t-2 border-dashed border-pos-ink pt-3 text-3xl`}>
                    <span>Total</span>
                    <span>₱179</span>
                  </p>
                </div>
              </div>
            </Tile>
          </ul>
        </section>

        <section id="try" className="bg-white">
          <div className={`${wrap} py-20 sm:py-24`}>
            <h2 className={h2}>Try a sale</h2>
            <p className="mt-4 mb-10 max-w-xl text-lg leading-relaxed text-pretty text-pos-muted">
              These are sample products. Nothing you tap here is saved.
            </p>
            <CounterDemo />
          </div>
        </section>

        <section id="day" className="bg-pos-ink">
          <div className={`${wrap} py-20 sm:py-24`}>
            <h2 className={`${h2} max-w-3xl text-white`}>Busy day at the counter? Keep the line moving.</h2>
            <DayStory />
          </div>
        </section>

        <section className="p-3 sm:p-5">
          <div className="relative isolate flex min-h-[34rem] items-end overflow-clip rounded-[2rem] bg-pos-ink text-white">
            <Image
              src="/landing/roadside-stores.jpg"
              alt="Customers buying from a row of roadside stores on a sunny day"
              fill
              sizes="100vw"
              className="-z-20 object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/50 to-transparent" />
            <div className="p-6 sm:p-12">
              <h2 className={`${h2} max-w-2xl`}>Made for the store on your street</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-pretty">
                For an owner or a single attendant who has a line to serve and no time to learn a complicated system.
              </p>
            </div>
          </div>
        </section>

        <section id="features" className={`${wrap} py-20 sm:py-24`}>
          <h2 className={h2}>What is inside</h2>
          <div className="mt-12 space-y-4">
            {FEATURES.map((group) => (
              <div key={group.title} className="grid gap-6 rounded-3xl bg-white p-6 sm:p-10 md:grid-cols-[14rem_1fr] md:gap-10">
                <h3 className={`${sign} text-4xl leading-none text-pos-blue`}>{group.title}</h3>
                <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                  {group.items.map(([title, text]) => (
                    <div key={title}>
                      <dt className="font-semibold">{title}</dt>
                      <dd className="mt-1 leading-relaxed text-pretty text-pos-muted">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-pos-sun">
          <div className={`${wrap} py-20 sm:py-24`}>
            <h2 className={h2}>Three steps to your first sale</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {STEPS.map(([title, text], i) => (
                <li key={title}>
                  <span aria-hidden="true" className={`${sign} block text-[8rem] leading-[0.8]`}>
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-pretty">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="bg-white">
          <div className={`${wrap} grid items-start gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.6fr]`}>
            <h2 className={h2}>Questions</h2>
            <div className="border-t-2 border-pos-ink">
              {FAQ.map(([question, answer]) => (
                <details key={question} className="group border-b border-pos-ink/20">
                  <summary
                    className={`flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold hover:text-pos-blue [&::-webkit-details-marker]:hidden ${focusLight}`}
                  >
                    {question}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="size-8 shrink-0 rounded-lg bg-pos-sun p-2 stroke-pos-ink stroke-2 transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none"
                    >
                      <path d="M8 1v14M1 8h14" />
                    </svg>
                  </summary>
                  <p className="max-w-prose pb-6 leading-relaxed text-pretty text-pos-muted">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-pos-blue text-white">
          <div className={`${wrap} flex flex-wrap items-center justify-between gap-8 py-20`}>
            <h2 className={`${h2} max-w-2xl`}>Ready to open your register?</h2>
            <Link href="/auth/register" prefetch={false} className={yellowButton}>
              Register your store
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-pos-ink text-zinc-300">
        <div className={`${wrap} py-10 text-sm`}>
          <p className={`${sign} text-3xl text-white`}>POSystem</p>
          <p className="mt-4 max-w-md leading-relaxed">
            The people and stores photographed are not POSystem customers. Photos are cropped and darkened,{' '}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/" className={`underline ${focus}`}>
              CC BY-SA 4.0
            </a>
            :{' '}
            {CREDITS.map(([label, author, href], i) => (
              <span key={href}>
                {i > 0 && ', '}
                <a href={href} className={`underline ${focus}`}>
                  {label} by {author}
                </a>
              </span>
            ))}
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
