import type { Metadata } from "next";
import Link from "next/link";
import { Coins, FiveWeeks, FrozenCalendar, StreakWeek, WeekChart } from "@/components/PlusArt";
import { Reveal } from "@/components/Reveal";
import { AppStoreBadge, AppleDevicesIcon, ComingSoonChip, GooglePlayBadge } from "@/components/StoreBadges";
import { Decorate } from "@/components/room/Decorate";
import { Devices } from "@/components/room/Devices";
import { faqs, features } from "@/lib/home-content";
import { RoomTour } from "@/components/room/RoomTour";
import { AUTHOR, CONTACT_EMAIL, HOME_DESCRIPTION, HOME_TITLE, KEYWORDS, LOGO, OG_IMAGE, SITE_NAME, STORE_LINKS, absoluteUrl, openGraphFor } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: openGraphFor({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
};

// The first note's stores: each store's own badge, or a "Coming soon" chip for a store without a STORE_LINKS entry.
function StoreList() {
  return (
    <ul className="tour-stores" aria-label="Download">
      {/* App Store first: Apple's badge rules ask for it when other stores' badges are beside it. */}
      <li>
        {STORE_LINKS.ios ? (
          <AppStoreBadge href={STORE_LINKS.ios} />
        ) : (
          <ComingSoonChip platform="iPhone and iPad" icon={<AppleDevicesIcon className="soon-chip-icon" />} />
        )}
      </li>
      <li>
        {STORE_LINKS.android ? <GooglePlayBadge href={STORE_LINKS.android} /> : <ComingSoonChip platform="Android" />}
      </li>
    </ul>
  );
}

// What the tour shows, one note per stop (components/room/RoomTour.tsx).
const tourNotes: { anchor?: string; content: React.ReactNode }[] = [
  {
    content: (
      <>
        <h1 className="eyebrow">Pets on Focus</h1>
        <p className="tour-headline">Focus together.</p>
        <p className="tour-body">A calm, cute focus timer with a hand-drawn pet who sits with you in a small, cosy room.</p>
        <StoreList />
      </>
    ),
  },
  {
    anchor: "how-it-works",
    content: (
      <>
        <h2 className="visually-hidden">How it works</h2>
        <p className="eyebrow">How it works · 01 / 03</p>
        <h3 className="tour-title">Start, and your pet settles in.</h3>
        <p className="tour-body">
          Five minutes to four hours, or Pomodoro cycles. Your pet naps and stretches beside you. Step away for
          more than 10 seconds and the session ends; you get a heads-up the moment you leave.
        </p>
      </>
    ),
  },
  {
    content: (
      <>
        <p className="eyebrow">How it works · 02 / 03</p>
        <h3 className="tour-title">Finish, and your pet brings a gift.</h3>
        <p className="tour-body">
          Your pet celebrates, you earn coins for the room, and a find goes into your collection. The rarest
          gifts come from streaks.
        </p>
      </>
    ),
  },
  {
    content: (
      <>
        <p className="eyebrow">How it works · 03 / 03</p>
        <h3 className="tour-title">Turn around. Your progress is on the wall.</h3>
        <p className="tour-body">
          Today&rsquo;s sessions on the chalkboard, your streak on the calendar, and a pennant for every milestone
          from 1 to 100 days.
        </p>
      </>
    ),
  },
  {
    content: (
      <>
        <p className="eyebrow">Collection</p>
        <h3 className="tour-title">Seven gifts to find.</h3>
        <p className="tour-body">
          Five turn up after sessions, Common to Rare. An Epic waits at a 7-day streak and a Legendary at 30 days.
        </p>
      </>
    ),
  },
];

// Pets on Focus Plus, each perk beside what the free app does. Titles are the app's own benefit lines
// (PlusPerks.benefitLines); facts from the Plus perks spec (2026-10-17). No prices, no trial, nothing free moved
// behind Plus. `art` is the row's own picture, beside its words.
type Side = { art: React.ReactNode; say: string };
const plusRows: { title: string; body?: React.ReactNode; art?: React.ReactNode; free: Side; plus: Side }[] = [
  {
    title: "Double coins from every finished session",
    body: (
      <>
        One 25-minute session. Pomodoro work cycles count too, and the coins go to <a href="#decorate">your room</a>.
      </>
    ),
    free: {
      art: (
        <div className="vs-coins">
          <Coins count={5} />
        </div>
      ),
      say: "5 coins",
    },
    plus: {
      art: (
        <div className="vs-coins">
          <Coins count={10} />
        </div>
      ),
      say: "10 coins",
    },
  },
  {
    title: "Miss a day a week, keep your streak",
    body: "One missed day in any seven is covered when you finish a session the next day. The frozen day isn’t counted.",
    art: <FrozenCalendar />,
    free: { art: <StreakWeek plan="free" />, say: "After a missed day, the streak starts again at 1." },
    plus: { art: <StreakWeek plan="plus" />, say: "A day off that doesn’t cost you your streak." },
  },
  {
    title: "Five-week calendar and best hours in Stats",
    body: "Free shows this week. Plus adds the last five weeks and your best hours.",
    free: { art: <WeekChart />, say: "This week’s chart, your streak and your average." },
    plus: {
      art: <FiveWeeks />,
      say: "The last 35 days, and the two hours when most focus starts.",
    },
  },
];

const plusPlans: { name: string; body: string }[] = [
  { name: "Monthly or annual", body: "A subscription through Google Play or the App Store. Cancel anytime in the store." },
  { name: "Lifetime", body: "One payment, no subscription." },
  { name: "New phone or a reinstall", body: "Plus comes back with Restore Purchases in Settings, on the same store account." },
];

// Structured data for search engines: who makes the app, what this site is, and what the app is.
// Organization.logo and WebSite.name are what Google reads to show the icon and site name in results.
const ORG_ID = absoluteUrl("/#organization");
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: absoluteUrl("/"),
      logo: { "@type": "ImageObject", url: LOGO.url, width: LOGO.width, height: LOGO.height },
      email: CONTACT_EMAIL,
      founder: { "@type": "Person", name: AUTHOR },
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: SITE_NAME,
      url: absoluteUrl("/"),
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": absoluteUrl("/#app"),
      name: SITE_NAME,
      description: HOME_DESCRIPTION,
      url: absoluteUrl("/"),
      image: OG_IMAGE.url,
      applicationCategory: "ProductivityApplication",
      applicationSubCategory: "Focus timer",
      operatingSystem: "Android, iOS, iPadOS",
      keywords: KEYWORDS.join(", "),
      featureList: features.map((f) => f.title),
      author: { "@type": "Person", name: AUTHOR },
      publisher: { "@id": ORG_ID },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      installUrl: [STORE_LINKS.ios, STORE_LINKS.android].filter(Boolean),
      sameAs: [STORE_LINKS.android, STORE_LINKS.ios].filter(Boolean),
    },
    // The FAQ below as structured data, word for word. Answers with links (contact) stay out: the text must be plain.
    {
      "@type": "FAQPage",
      "@id": absoluteUrl("/#faq"),
      mainEntity: faqs
        .filter((f): f is { q: string; a: string } => typeof f.a === "string")
        .map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <RoomTour notes={tourNotes} />

      <section id="decorate" className="section" aria-labelledby="decorate-title">
        <div className="container">
          <h2 id="decorate-title" className="section-title" data-reveal>
            Make the room yours.
          </h2>
          <p className="section-lede" data-reveal>
            Finish a session, earn coins and spend them on the room. Decorating is part of the free app.{" "}
            <a href="#plus">Plus</a> only fills the coin jar faster. Swipe or use the arrows to turn the room, and tap anything with a dashed line.
          </p>
          <Decorate />
        </div>
      </section>

      <section id="screens" className="section" aria-labelledby="screens-title">
        <div className="container">
          <h2 id="screens-title" className="section-title" data-reveal>
            At home on every screen.
          </h2>
          <p className="section-lede" data-reveal>
            Phones, foldables and tablets, on Android and on iPhone and iPad. On a bigger screen the room opens
            up around your pet.
          </p>
          <Devices />
        </div>
      </section>

      <section id="features" className="section" aria-labelledby="features-title">
        <div className="container">
          <h2 id="features-title" className="section-title" data-reveal>
            More in the app
          </h2>
          <ul className="features">
            {features.map((f) => (
              <li key={f.title} className="feature" data-reveal>
                <h3 className="feature-title">{f.title}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ul>
          <p className="section-lede" data-reveal>
            Comparing apps? Read{" "}
            <Link href="/guides/cute-productivity-apps-that-make-focusing-cosy/">how to pick a cute focus app that works</Link>
            , or browse all the <Link href="/guides/">focus and study guides</Link>.
          </p>
        </div>
      </section>

      <section id="plus" className="section section--dark" aria-label="Plus and privacy">
        <div className="container">
          <div className="plus-head" data-reveal>
            <h2 className="section-title">Pets on Focus Plus</h2>
            <p className="plus-lede">The free app is the whole app. Plus is for anyone who’d like a little more.</p>
          </div>
          <ul className="vs">
            {plusRows.map((r) => (
              <li key={r.title} className="vs-row" data-reveal>
                <div className="vs-head">
                  <div>
                    <h3 className="vs-title">{r.title}</h3>
                    {r.body && <p>{r.body}</p>}
                  </div>
                  {r.art && <div className="vs-head-art">{r.art}</div>}
                </div>
                <ul className="vs-sides">
                  {(["free", "plus"] as const).map((plan) => (
                    <li key={plan} className={`vs-side vs-side--${plan}`}>
                      <span className="vs-plan">{plan === "free" ? "Free" : "Plus"}</span>
                      <div className="vs-art">{r[plan].art}</div>
                      <p className="vs-say">{r[plan].say}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <dl className="plus-plans" data-reveal>
            {plusPlans.map((p) => (
              <div key={p.name}>
                <dt>{p.name}</dt>
                <dd>{p.body}</dd>
              </div>
            ))}
          </dl>

          <article className="card card--split" aria-labelledby="privacy-title" data-reveal>
            <h2 id="privacy-title" className="card-title">
              Privacy, in short
            </h2>
            <div className="card-text">
              <p>
                No account. No sign-up. Your tasks, coins and room stay on your device. The app sends crash reports so
                bugs can be fixed, and usage stats (on by default, off in Settings) so it can get better. Never
                anything you type, and it never sells your data.
              </p>
              <p>
                <Link href="/privacy/" className="link-accent">
                  Read the Privacy Policy →
                </Link>
              </p>
            </div>
          </article>
        </div>
      </section>

      <section id="faq" className="section" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div data-reveal>
            <h2 id="faq-title" className="section-title">
              Questions, answered
            </h2>
          </div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q} className="faq-item" data-reveal>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Reveal />
    </>
  );
}
