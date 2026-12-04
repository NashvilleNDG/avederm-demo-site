import Header, { Mark } from "@/components/Header";
import LoupeField from "@/components/LoupeField";
import Ledger from "@/components/Ledger";
import Overhead from "@/components/Overhead";
import Scan from "@/components/Scan";
import { FAQ, SITE } from "@/lib/site";

const Book = ({ children = "Book a visit", className = "" }: { children?: React.ReactNode; className?: string }) => (
  <a className={`btn btn--fluoro ${className}`} href={SITE.booking} target="_blank" rel="noopener">
    {children} <span aria-hidden="true">↗</span>
  </a>
);

function Strip({ n, label, meta }: { n: string; label: string; meta: string }) {
  return (
    <div className="strip mono" aria-hidden="true">
      <span>§{n}</span>
      <span>{label}</span>
      <span className="strip-rule" />
      <span className="strip-meta">{meta}</span>
    </div>
  );
}

const PROTOCOL = [
  {
    k: "Observe",
    t: "Unhurried visits mean the first thing we do is look: carefully, and at the whole picture, not only the spot you came in about.",
    g: (
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" />
        <circle cx="60" cy="60" r="36" />
        <circle cx="60" cy="60" r="20" />
        <circle className="g-hot" cx="60" cy="60" r="4" />
      </svg>
    ),
  },
  {
    k: "Assess",
    t: "Careful assessment grounded in board-certified training. The aim is diagnostic confidence before any plan is made.",
    g: (
      <svg viewBox="0 0 120 120">
        <path d="M8 40h104M8 80h104M40 8v104M80 8v104" />
        <rect className="g-hot" x="44" y="44" width="32" height="32" />
      </svg>
    ),
  },
  {
    k: "Explain",
    t: "Education is part of the visit. You leave understanding your skin, what we found, and why we recommend what we do.",
    g: (
      <svg viewBox="0 0 120 120">
        <circle cx="24" cy="92" r="10" />
        <circle cx="96" cy="28" r="10" />
        <path className="g-hot" d="M31 85L89 35" />
        <path d="M8 112h104" />
      </svg>
    ),
  },
  {
    k: "Follow",
    t: "Built for long-term physician–patient relationships, grounded in trust, so your skin is understood over years, not single appointments.",
    g: (
      <svg viewBox="0 0 120 120">
        <path d="M8 96h104" />
        {[16, 36, 56, 76, 96].map((x, i) => (
          <circle key={x} className={i === 4 ? "g-hot" : ""} cx={x + 4} cy={88 - i * 14} r="5" />
        ))}
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <Scan />

      <main id="main">
        {/* ───────────── 00 · FIELD ───────────── */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-field" data-gl="pending">
            <LoupeField />
          </div>

          <div className="hero-inner">
            <p className="mono hero-kicker">
              <span>Avenue Dermatology</span>
              <span>Midtown · Nashville, TN</span>
              <span>Physician-led · Direct-pay</span>
            </p>

            <h1 id="hero-title" className="hero-title">
              <span className="ht-a">Look</span>{" "}
              <span className="ht-b">closer.</span>
              <span className="sr-only"> Avenue Dermatology is a physician-led, direct-pay dermatologist in Nashville, Tennessee.</span>
            </h1>

            <div className="hero-foot">
              <p className="hero-lede">
                Thoughtful skin health, practiced with precision. A physician-led, direct-pay dermatology clinic in Midtown
                Nashville, with unhurried visits and the time to actually look.
              </p>
              <div className="hero-ctas">
                <Book />
                <a className="btn btn--ghost" href="#ledger">
                  See every price
                </a>
              </div>
            </div>
          </div>

          <div className="hero-hud mono" aria-hidden="true">
            <span>
              <i className="dot" /> Instrument live
            </span>
            <span className="hide-sm">Mode: cross-polarized</span>
            <span className="hide-sm">{SITE.street}</span>
            <span className="hud-hint"><span className="hint-fine">Move the lens</span><span className="hint-touch">Drag the lens</span> ↗</span>
          </div>
        </section>

        {/* ───────────── STATEMENT ───────────── */}
        <section className="statement" aria-label="Our approach">
          <p className="statement-text" data-scan>
            Medicine practiced with <span className="annot"><u>time</u><sup className="mono">A</sup></span>,{" "}
            <span className="annot"><u>intention</u><sup className="mono">B</sup></span>, and{" "}
            <span className="annot"><u>education</u><sup className="mono">C</sup></span>. Without excess or compromise.
          </p>
          <ul className="statement-legend mono" data-scan>
            <li>
              <b>A</b> Unhurried visits, with time to look carefully
            </li>
            <li>
              <b>B</b> Physician-led and direct-pay, by design
            </li>
            <li>
              <b>C</b> You leave understanding your skin
            </li>
          </ul>
        </section>

        {/* ───────────── 01 · PROTOCOL ───────────── */}
        <section className="sec" id="protocol" aria-labelledby="protocol-title">
          <Strip n="01" label="Protocol" meta="How a visit runs" />
          <h2 className="sec-title" id="protocol-title" data-scan>
            A visit, run like
            <br />
            an examination.
          </h2>
          <ol className="protocol">
            {PROTOCOL.map((p, i) => (
              <li key={p.k} className="protocol-step" data-scan style={{ ["--i" as string]: i }}>
                <div className="protocol-glyph" aria-hidden="true">
                  {p.g}
                </div>
                <p className="mono protocol-n">{String(i + 1).padStart(2, "0")} / 04</p>
                <h3>{p.k}</h3>
                <p>{p.t}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ───────────── 02 · LEDGER ───────────── */}
        <section className="sec sec--ledger" id="ledger" aria-labelledby="ledger-title">
          <Strip n="02" label="The Ledger" meta="Services & transparent pricing" />
          <div className="ledger-head">
            <h2 className="sec-title" id="ledger-title" data-scan>
              Every price,
              <br />
              measured in public.
            </h2>
            <div className="ledger-direct">
              <p className="mono kicker">Direct-pay · no insurance</p>
              <p>
                We don’t bill insurance, so the reading on the scale is the price you pay. That model is what buys the
                time: unhurried visits and a careful assessment.
              </p>
              <p className="muted">
                You can submit your receipts to your insurer for possible out-of-network reimbursement. It depends on your
                plan and is not guaranteed.
              </p>
            </div>
          </div>
          <Ledger />
        </section>

        {/* ───────────── 03 · OBSERVERS ───────────── */}
        <section className="sec" id="observers" aria-labelledby="observers-title">
          <Strip n="03" label="Observers" meta="Your clinicians" />
          <h2 className="sec-title" id="observers-title" data-scan>
            Two sets of eyes.
            <br />
            Trained to look closer.
          </h2>

          <div className="plates">
            <article className="plate" aria-labelledby="np-name">
              <div className="plate-photo" role="img" aria-label="Photo placeholder for Neelam Patel, MD">
                <span className="mono">Photo slot · Portrait of Neelam Patel, MD · replace with real photograph</span>
              </div>
              <div className="plate-body">
                <p className="mono plate-id">Plate A · Founder</p>
                <h3 id="np-name">
                  Neelam Patel<span>, MD</span>
                </h3>
                <p className="plate-role">Board-certified dermatologist</p>
                <dl className="spec mono">
                  <div>
                    <dt>Training</dt>
                    <dd>Vanderbilt University · University of Mississippi</dd>
                  </div>
                  <div>
                    <dt>Focus</dt>
                    <dd>Sun protection · Skin cancer prevention · Long-term skin health</dd>
                  </div>
                  <div>
                    <dt>Roots</dt>
                    <dd>Deep local roots · Strong clinical background</dd>
                  </div>
                </dl>
                <p>
                  Dr. Patel founded Avenue Dermatology to practice medicine with time, intention and a focus on education,
                  building lasting physician–patient relationships grounded in trust and care.
                </p>
              </div>
            </article>

            <article className="plate" aria-labelledby="hh-name">
              <div className="plate-photo plate-photo--b" role="img" aria-label="Photo placeholder for Haylie Hendrickson, PA-C">
                <span className="mono">Photo slot · Portrait of Haylie Hendrickson, PA-C · replace with real photograph</span>
              </div>
              <div className="plate-body">
                <p className="mono plate-id">Plate B · Physician assistant</p>
                <h3 id="hh-name">
                  Haylie Hendrickson<span>, PA-C</span>
                </h3>
                <p className="plate-role">Board-certified physician assistant</p>
                <dl className="spec mono">
                  <div>
                    <dt>Experience</dt>
                    <dd>Dermatology · Aesthetics · Plastic surgery</dd>
                  </div>
                  <div>
                    <dt>Education</dt>
                    <dd>University of Arizona (undergraduate) · University of Evansville (Master of PA Studies)</dd>
                  </div>
                  <div>
                    <dt>Approach</dt>
                    <dd>Patient-first · Strong eye for detail</dd>
                  </div>
                </dl>
                <p>
                  Haylie brings thoughtful, balanced care that supports both skin health and confidence, informed by
                  experience across medical dermatology, aesthetics and plastic surgery.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* ───────────── 04 · OVERHEAD ───────────── */}
        <section className="sec sec--overhead" id="overhead" aria-labelledby="overhead-title">
          <Strip n="04" label="Overhead" meta="Sun protection, made visible" />
          <div className="overhead-head">
            <h2 className="sec-title" id="overhead-title" data-scan>
              The sun, right now,
              <br />
              above our office.
            </h2>
            <p className="overhead-intro">
              Sun protection and skin cancer prevention are at the center of Dr. Patel’s practice. So this section isn’t a
              stock photo of a beach. It is today’s real sun, calculated for 1800 West End Ave.
            </p>
          </div>
          <Overhead />
          <div className="overhead-cta">
            <p>
              Shade, protective clothing and broad-spectrum sunscreen are everyday protection. A <b>total body skin exam</b>{" "}
              is <span className="mono">$175</span>.
            </p>
            <Book>Book a skin exam</Book>
          </div>
        </section>

        {/* ───────────── 05 · VISIT ───────────── */}
        <section className="sec sec--visit" id="visit" aria-labelledby="visit-title">
          <Strip n="05" label="Visit" meta="Location · Hours · Contact" />
          <h2 className="sec-title" id="visit-title" data-scan>
            Find the instrument.
          </h2>

          <div className="visit">
            <div className="visit-coord" aria-hidden="true">
              <svg viewBox="0 0 400 400">
                {[40, 90, 140, 190].map((r) => (
                  <circle key={r} cx="200" cy="200" r={r} />
                ))}
                <path d="M0 200h400M200 0v400" />
                <circle className="g-hot" cx="200" cy="200" r="6" />
              </svg>
              <span className="mono vc-a">36.15°N</span>
              <span className="mono vc-b">86.80°W</span>
              <span className="mono vc-c">Midtown · near Vanderbilt &amp; The Gulch</span>
            </div>

            <div className="visit-data">
              <address className="visit-addr">
                <span>1800 West End Ave</span>
                <span>Suite 300</span>
                <span>Nashville, TN 37203</span>
              </address>
              <a
                className="link mono"
                href="https://www.google.com/maps/search/?api=1&query=1800+West+End+Ave+Suite+300+Nashville+TN+37203"
                target="_blank"
                rel="noopener"
              >
                Open in Maps ↗
              </a>

              <dl className="hours mono">
                <div>
                  <dt>Mon–Fri</dt>
                  <dd>8:00am – 4:00pm</dd>
                </div>
                <div>
                  <dt>Sat–Sun</dt>
                  <dd>By appointment</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a className="link" href={`mailto:${SITE.email}`}>
                      {SITE.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Instagram</dt>
                  <dd>
                    <a className="link" href={SITE.instagram} target="_blank" rel="noopener">
                      {SITE.instagramHandle}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>None. Book online or email us.</dd>
                </div>
              </dl>
              <Book>Book online</Book>
            </div>
          </div>

          <div className="faq" id="faq">
            <h3 className="mono kicker">Field notes · common questions</h3>
            {FAQ.map((f, i) => (
              <details key={f.q} className="faq-item">
                <summary>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <span>{f.q}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="ftr">
        <a className="ftr-big" href={SITE.booking} target="_blank" rel="noopener">
          <span>Look closer.</span>
          <span className="ftr-big-cta mono">
            Book at avederm.janeapp.com <span aria-hidden="true">↗</span>
          </span>
        </a>
        <div className="ftr-row mono">
          <span className="ftr-brand">
            <Mark /> Avenue Dermatology · Ave Derm
          </span>
          <span>1800 West End Ave, Suite 300, Nashville, TN 37203</span>
          <span>
            <a className="link" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </span>
          <span>© 2026 Avenue Dermatology</span>
        </div>
        <p className="ftr-note">
          Information on this site is general and is not a substitute for an individual medical evaluation. Results of any
          treatment vary from person to person.
        </p>
      </footer>
    </>
  );
}
