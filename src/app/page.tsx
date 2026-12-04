import Image from "next/image";
import Header, { Monogram } from "@/components/Header";
import Motion from "@/components/Motion";
import Services from "@/components/Services";
import Journey from "@/components/Journey";
import SunToday from "@/components/SunToday";
import MapFacade from "@/components/MapFacade";
import { FAQ, SITE } from "@/lib/site";

const Arrow = () => (
  <span className="btn-arrow" aria-hidden="true">
    ↗
  </span>
);

function Book({ label = "Book a visit", variant = "gold", magnetic = true }: { label?: string; variant?: string; magnetic?: boolean }) {
  return (
    <a className={`btn btn--${variant}`} href={SITE.booking} target="_blank" rel="noopener" {...(magnetic ? { "data-magnetic": "" } : {})}>
      <span>{label}</span>
      <Arrow />
    </a>
  );
}

function Eyebrow({ n, children }: { n?: string; children: React.ReactNode }) {
  return (
    <p className="eyebrow" data-reveal="fade">
      {n && <span className="eyebrow-n">{n} /</span>} {children}
    </p>
  );
}

const HERO = [
  { src: "/images/skin-morning-light.jpg", alt: "A woman with eyes closed, her face lit by warm morning sunlight" },
  { src: "/images/skincare-ivory.jpg", alt: "" },
  { src: "/images/skin-portrait-bright.jpg", alt: "" },
  { src: "/images/clinic-lounge.jpg", alt: "" },
];

const CARE = [
  {
    t: "Skin Cancer & Screening",
    d: "Total body skin exams, biopsies and careful monitoring of moles and spots.",
    tab: "medical",
    icon: (
      <svg viewBox="0 0 48 48">
        <circle cx="21" cy="21" r="12" />
        <path d="M30 30l11 11" />
        <circle cx="21" cy="21" r="3.2" className="fill" />
      </svg>
    ),
  },
  {
    t: "Acne",
    d: "Acne consultations, hormonal acne management and isotretinoin (Accutane) care.",
    tab: "acne",
    icon: (
      <svg viewBox="0 0 48 48">
        <path d="M24 7c6 8 11 14 11 21a11 11 0 0 1-22 0c0-7 5-13 11-21z" />
        <path d="M19 30a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    t: "Hair & Scalp",
    d: "Hair loss evaluation, and care for psoriasis, dermatitis and alopecia of the scalp.",
    tab: "hair",
    icon: (
      <svg viewBox="0 0 48 48">
        <path d="M14 40c2-12 0-20-4-30" />
        <path d="M24 40c1-12 0-21-2-32" />
        <path d="M34 40c0-11 2-19 6-28" />
      </svg>
    ),
  },
  {
    t: "Cosmetic",
    d: "Cosmetic consultations, neurotoxin, dermal filler, laser treatments and medical-grade skincare.",
    tab: "cosmetic",
    icon: (
      <svg viewBox="0 0 48 48">
        <path d="M24 6l3.2 11.8L39 21l-11.8 3.2L24 36l-3.2-11.8L9 21l11.8-3.2z" />
        <path d="M37 33l1.2 3.8L42 38l-3.8 1.2L37 43l-1.2-3.8L32 38l3.8-1.2z" />
      </svg>
    ),
  },
];

const PILLARS = [
  ["Time", "Unhurried visits and careful assessment, so nothing important is rushed."],
  ["Intention", "A physician-led practice built on lasting relationships, grounded in trust and care."],
  ["Education", "You leave understanding your skin, your options and the reasoning behind them."],
  ["Direct-pay", "No insurance billing. Every price is listed openly, before you book."],
];

const MARQUEE = [
  "Total body skin exams",
  "Skin cancer prevention",
  "Acne care",
  "Hair loss evaluation",
  "Skin biopsies",
  "Scalp conditions",
  "Cosmetic consultations",
  "Medical-grade skincare",
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <Motion />

      <main id="main">
        {/* ═════════ HERO ═════════ */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="dot" /> Avenue Dermatology · Midtown Nashville
            </p>
            <h1 id="hero-title" className="display hero-title">
              <span className="hl">
                <span>Thoughtful skin health,</span>
              </span>{" "}
              <span className="hl">
                <em>practiced with precision.</em>
              </span>
            </h1>
            <div className="hero-row">
              <p className="hero-lede">
                Physician-led, direct-pay dermatology near Vanderbilt and The Gulch. Unhurried visits, careful assessment
                and care you understand, without excess or compromise.
              </p>
              <div className="hero-ctas">
                <Book />
                <a className="ulink ulink--arrow" href="#services">
                  See transparent pricing <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-window">
            <div className="hero-slides">
              {HERO.map((h, i) => (
                <div className="hero-slide" key={h.src} style={{ ["--i" as string]: i }}>
                  <Image src={h.src} alt={h.alt} fill sizes="100vw" quality={70} preload={i === 0} loading={i === 0 ? "eager" : "lazy"} />
                </div>
              ))}
            </div>
            <div className="hero-card">
              <p className="hero-card-k">Open</p>
              <p>
                Mon–Fri · 8am–4pm
                <br />
                <span>Weekends by appointment</span>
              </p>
            </div>
            <ul className="hero-chips" aria-label="At a glance">
              <li>Physician-led</li>
              <li>Direct-pay</li>
              <li>Every price listed</li>
            </ul>
          </div>
        </section>

        {/* ═════════ MARQUEE ═════════ */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div className="marquee-set" key={k}>
                {MARQUEE.map((m) => (
                  <span key={m}>
                    {m}
                    <i />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ═════════ HOW CAN WE HELP ═════════ */}
        <section className="sec care" id="care" aria-labelledby="care-title">
          <div className="sec-head sec-head--split">
            <div>
              <Eyebrow>How can we help?</Eyebrow>
              <h2 id="care-title" className="display h2" data-reveal="lines">
                Care for every season <em>of your skin.</em>
              </h2>
            </div>
            <p className="lead" data-reveal="fade">
              Medical, procedural and cosmetic dermatology under one roof, led by a board-certified dermatologist.
            </p>
          </div>
          <ul className="care-grid" data-reveal="fade" data-stagger>
            {CARE.map((c) => (
              <li key={c.t} className="care-card">
                <span className="care-icon" aria-hidden="true">
                  {c.icon}
                </span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <a className="ulink ulink--arrow" href="#services" data-tab={c.tab}>
                  Explore care <span aria-hidden="true">→</span>
                  <span className="sr-only">: {c.t}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ═════════ 01 PHILOSOPHY ═════════ */}
        <section className="sec philo" aria-labelledby="philo-title">
          <div className="philo-grid">
            <div className="philo-media" data-reveal="image">
              <Image src="/images/clinic-waiting-chairs.jpg" alt="Warm wooden chairs in a bright, quiet waiting area" fill sizes="(max-width: 900px) 100vw, 45vw" quality={70} />
            </div>
            <div className="philo-copy">
              <Eyebrow n="01">An introduction</Eyebrow>
              <h2 id="philo-title" className="display h2" data-reveal="lines">
                Medicine with time. <em>Care with intention.</em>
              </h2>
              <p className="lead" data-reveal="fade">
                Dr. Neelam Patel founded Avenue Dermatology to practice medicine with time, intention and a focus on
                education. Visits leave room for questions and explanation, and for a relationship that lasts for years.
              </p>
              <ul className="pillars" data-reveal="fade" data-stagger>
                {PILLARS.map(([k, v]) => (
                  <li key={k}>
                    <h3>{k}</h3>
                    <p>{v}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="stats" data-reveal="fade" data-stagger>
            <div>
              <dt>Board-certified providers</dt>
              <dd>
                <span data-count="2">2</span>
              </dd>
            </div>
            <div>
              <dt>Services, every price listed</dt>
              <dd>
                <span data-count="21">21</span>
              </dd>
            </div>
            <div>
              <dt>New patient comprehensive visit</dt>
              <dd>
                <small>$</small>
                <span data-count="225">225</span>
              </dd>
            </div>
            <div>
              <dt>Weekday hours</dt>
              <dd>
                <span data-count="8">8</span>
                <small>am</small>
                <span className="stat-dash">–</span>
                <span data-count="4">4</span>
                <small>pm</small>
              </dd>
            </div>
          </dl>
        </section>

        {/* ═════════ 02 CONCERNS (BENTO) ═════════ */}
        <section className="sec bento-sec" aria-labelledby="bento-title">
          <div className="sec-head sec-head--center">
            <Eyebrow n="02">What brings you in</Eyebrow>
            <h2 id="bento-title" className="display h2" data-reveal="lines">
              What would you <em>love to change?</em>
            </h2>
          </div>
          <ul className="bento">
            <li className="bn bn--a" data-reveal="image">
              <a href="#services" data-tab="medical">
                <Image src="/images/skin-check-magnifier.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" quality={70} />
                <span className="bn-copy">
                  <span className="bn-k">Total body skin exam · $175</span>
                  <span className="bn-t">
                    Keep an eye on <em>a changing mole</em>
                  </span>
                </span>
              </a>
            </li>
            <li className="bn bn--b" data-reveal="image">
              <a href="#services" data-tab="acne">
                <Image src="/images/skin-natural-portrait.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" quality={70} />
                <span className="bn-copy">
                  <span className="bn-k">Acne consultation · $175</span>
                  <span className="bn-t">
                    Get ahead of <em>stubborn acne</em>
                  </span>
                </span>
              </a>
            </li>
            <li className="bn bn--c bn--text" data-reveal="fade">
              <a href="#services" data-tab="hair">
                <span className="bn-copy">
                  <span className="bn-k">Hair loss evaluation · $200</span>
                  <span className="bn-t">
                    Understand <em>thinning hair</em>
                  </span>
                </span>
                <span className="bn-go" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li className="bn bn--d" data-reveal="image">
              <a href="#services" data-tab="cosmetic">
                <Image src="/images/cosmetic-portrait-warm.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 25vw" quality={70} />
                <span className="bn-copy">
                  <span className="bn-k">Cosmetic consultation · $150</span>
                  <span className="bn-t">
                    Soften <em>fine lines</em>, gently
                  </span>
                </span>
              </a>
            </li>
            <li className="bn bn--e bn--text bn--gold" data-reveal="fade">
              <a href="#services" data-tab="hair">
                <span className="bn-copy">
                  <span className="bn-k">Scalp conditions · $175</span>
                  <span className="bn-t">
                    Calm <em>an itchy, flaky scalp</em>
                  </span>
                </span>
                <span className="bn-go" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
            <li className="bn bn--f" data-reveal="image">
              <a href="#services" data-tab="cosmetic">
                <Image src="/images/skin-portrait-bright.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 75vw" quality={70} />
                <span className="bn-copy">
                  <span className="bn-k">Medical-grade skincare · curated in-clinic</span>
                  <span className="bn-t">
                    Build a routine <em>that truly fits</em>
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </section>

        {/* ═════════ 03 SERVICES & PRICING ═════════ */}
        <section className="sec svc-sec" id="services" aria-labelledby="svc-title">
          <div className="sec-head sec-head--split">
            <div>
              <Eyebrow n="03">Care &amp; pricing</Eyebrow>
              <h2 id="svc-title" className="display h2" data-reveal="lines">
                Clear care. <em>Clear pricing.</em>
              </h2>
            </div>
            <p className="lead" data-reveal="fade">
              Every service and its price, listed in full. No surprise bills and no insurance paperwork, just a clear
              conversation about what you need.
            </p>
          </div>
          <div data-reveal="fade">
            <Services />
          </div>
        </section>

        {/* ═════════ 04 JOURNEY (PINNED) ═════════ */}
        <section className="sec jr-sec" id="journey" aria-labelledby="jr-title">
          <div className="sec-head">
            <Eyebrow n="04">Your visit</Eyebrow>
            <h2 id="jr-title" className="display h2" data-reveal="lines">
              Four steps, <em>never rushed.</em>
            </h2>
          </div>
          <Journey />
        </section>

        {/* ═════════ 05 TEAM ═════════ */}
        <section className="sec team-sec" id="team" aria-labelledby="team-title">
          <div className="sec-head sec-head--split">
            <div>
              <Eyebrow n="05">Your care team</Eyebrow>
              <h2 id="team-title" className="display h2" data-reveal="lines">
                Two providers. <em>One standard of care.</em>
              </h2>
            </div>
            <p className="lead" data-reveal="fade">
              Both of your providers are board-certified, and both practice the same way: carefully, personally and with
              time to explain.
            </p>
          </div>

          <div className="team" data-reveal="fade" data-stagger>
            <article className="doc" aria-labelledby="doc-np">
              <div className="doc-photo" data-reveal="image">
                <Image
                  src="/images/team-neelam-patel.jpg"
                  alt="Portrait of Neelam Patel, MD, smiling, in a white coat"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  quality={80}
                />
              </div>
              <div className="doc-body">
                <p className="doc-role">Founder · Board-certified dermatologist</p>
                <h3 id="doc-np">
                  Neelam Patel, <span>MD</span>
                </h3>
                <ul className="doc-creds">
                  <li>Trained at Vanderbilt University and the University of Mississippi</li>
                  <li>Clinical interests: sun protection, skin cancer prevention and long-term skin health</li>
                  <li>Deep local roots and a strong clinical background</li>
                </ul>
                <p className="doc-bio">
                  Dr. Patel founded Avenue Dermatology to practice medicine with time, intention and a focus on education,
                  building lasting physician–patient relationships grounded in trust and care.
                </p>
                <a className="ulink ulink--arrow" href={SITE.booking} target="_blank" rel="noopener">
                  Book with Dr. Patel <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            <article className="doc" aria-labelledby="doc-hh">
              <div className="doc-photo" data-reveal="image">
                <Image
                  src="/images/team-haylie-hendrickson.jpg"
                  alt="Portrait of Haylie Hendrickson, PA-C, smiling, in a charcoal blazer"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  quality={80}
                />
              </div>
              <div className="doc-body">
                <p className="doc-role">Board-certified physician assistant</p>
                <h3 id="doc-hh">
                  Haylie Hendrickson, <span>PA-C</span>
                </h3>
                <ul className="doc-creds">
                  <li>Master of Physician Assistant Studies, University of Evansville</li>
                  <li>Undergraduate studies at the University of Arizona</li>
                  <li>Experience in dermatology, aesthetics and plastic surgery</li>
                </ul>
                <p className="doc-bio">
                  With a strong eye for detail and a patient-first approach, Haylie provides thoughtful, balanced care that
                  supports both skin health and confidence.
                </p>
                <a className="ulink ulink--arrow" href={SITE.booking} target="_blank" rel="noopener">
                  Book with Haylie <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* ═════════ 06 SUN ═════════ */}
        <section className="sec sun-sec" aria-labelledby="sun-title">
          <div className="sun-grid">
            <div className="sun-media">
              <div className="sun-photo" data-parallax="6">
                <Image src="/images/sun-dappled-wall.jpg" alt="Warm afternoon sunlight falling in soft patterns across a wall" fill sizes="(max-width: 900px) 100vw, 50vw" quality={70} />
              </div>
              <div className="sun-float" data-reveal="fade">
                <SunToday />
              </div>
            </div>
            <div className="sun-copy">
              <Eyebrow n="06">Prevention</Eyebrow>
              <h2 id="sun-title" className="display h2" data-reveal="lines">
                Enjoy the sun. <em>Respect it, too.</em>
              </h2>
              <p className="lead" data-reveal="fade">
                Sun protection and skin cancer prevention are at the heart of Dr. Patel’s practice. The card shows the sun
                over our office today, calculated live in your browser.
              </p>
              <ul className="habits" data-reveal="fade" data-stagger>
                <li>Seek shade when the sun is high</li>
                <li>Cover up with clothing, a hat and sunglasses</li>
                <li>Use a broad-spectrum sunscreen every day</li>
                <li>
                  Book a total body skin exam <span className="price">$175</span>
                </li>
              </ul>
              <Book label="Book a skin exam" variant="dark" />
            </div>
          </div>
        </section>

        {/* ═════════ 07 WORDS (PLACEHOLDER) ═════════ */}
        <section className="sec words-sec" aria-labelledby="words-title">
          <div className="sec-head sec-head--center">
            <Eyebrow n="07">Patient stories</Eyebrow>
            <h2 id="words-title" className="display h2" data-reveal="lines">
              In their <em>own words.</em>
            </h2>
            <p className="placeholder-flag" data-reveal="fade">
              Placeholder · real patient reviews will appear here once collected with permission
            </p>
          </div>
          <ul className="words" data-reveal="fade" data-stagger>
            {[1, 2, 3].map((n) => (
              <li key={n} className="word-card">
                <span className="word-q" aria-hidden="true">
                  “
                </span>
                <p>Placeholder for a real patient review. Replace this text with a genuine quote, shared with permission.</p>
                <p className="word-by">Patient name or initials · Placeholder</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ═════════ 08 FAQ ═════════ */}
        <section className="sec faq-sec" id="faq" aria-labelledby="faq-title">
          <div className="faq-grid">
            <div className="faq-head">
              <Eyebrow n="08">Questions</Eyebrow>
              <h2 id="faq-title" className="display h2" data-reveal="lines">
                Good <em>questions.</em>
              </h2>
              <p className="lead" data-reveal="fade">
                Anything else? Email{" "}
                <a className="ulink" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
                .
              </p>
            </div>
            <div className="faq" data-reveal="fade" data-stagger>
              {FAQ.map((f) => (
                <details key={f.q} className="faq-item">
                  <summary>
                    <span>{f.q}</span>
                    <i aria-hidden="true" />
                  </summary>
                  <div className="faq-a">
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ 09 VISIT ═════════ */}
        <section className="sec visit-sec" id="visit" aria-labelledby="visit-title">
          <div className="sec-head">
            <Eyebrow n="09">Visit us</Eyebrow>
            <h2 id="visit-title" className="display h2" data-reveal="lines">
              Find us in <em>Midtown.</em>
            </h2>
          </div>
          <div className="visit">
            <div className="visit-map" data-reveal="image">
              <MapFacade />
            </div>
            <div className="visit-info" data-reveal="fade" data-stagger>
              <div className="vi">
                <h3>Address</h3>
                <address>
                  1800 West End Ave, Suite 300
                  <br />
                  Nashville, TN 37203
                </address>
              </div>
              <div className="vi">
                <h3>Hours</h3>
                <table className="hours">
                  <tbody>
                    <tr>
                      <th scope="row">Monday – Friday</th>
                      <td>8:00am – 4:00pm</td>
                    </tr>
                    <tr>
                      <th scope="row">Saturday – Sunday</th>
                      <td>By appointment</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="vi">
                <h3>Contact</h3>
                <p>
                  <a className="ulink" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                  <br />
                  <a className="ulink" href={SITE.instagram} target="_blank" rel="noopener">
                    Instagram {SITE.instagramHandle}
                  </a>
                </p>
                <p className="muted">We don’t have a phone line. Book online, or email us with questions.</p>
              </div>
              <div>
                <Book label="Book online" />
              </div>
            </div>
          </div>
        </section>

        {/* ═════════ FINAL CTA ═════════ */}
        <section className="cta" aria-labelledby="cta-title">
          <div className="cta-frame" data-reveal="image">
            <Image src="/images/window-light-plant.jpg" alt="" fill sizes="100vw" quality={70} />
            <div className="cta-copy">
              <p className="eyebrow eyebrow--light">Avenue Dermatology</p>
              <h2 id="cta-title" className="display cta-title">
                Your skin, <em>understood.</em>
              </h2>
              <p>Book your visit online, any time. Questions are always welcome at {SITE.email}.</p>
              <Book label="Book your visit" variant="light" />
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="foot-top">
          <div className="foot-brand">
            <Monogram className="monogram--lg" />
            <p className="display foot-word">
              Avenue <em>Dermatology</em>
            </p>
            <p className="foot-tag">Thoughtful skin health, practiced with precision.</p>
          </div>
          <div className="foot-cols">
            <div>
              <h3>Visit</h3>
              <p>
                1800 West End Ave, Suite 300
                <br />
                Nashville, TN 37203
              </p>
            </div>
            <div>
              <h3>Hours</h3>
              <p>
                Mon–Fri 8am–4pm
                <br />
                Sat–Sun by appointment
              </p>
            </div>
            <div>
              <h3>Contact</h3>
              <p>
                <a className="ulink" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
                <br />
                <a className="ulink" href={SITE.instagram} target="_blank" rel="noopener">
                  {SITE.instagramHandle}
                </a>
              </p>
            </div>
            <div>
              <h3>Explore</h3>
              <p className="foot-links">
                <a className="ulink" href="#services">
                  Care &amp; pricing
                </a>
                <a className="ulink" href="#team">
                  Care team
                </a>
                <a className="ulink" href="#faq">
                  FAQ
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© 2026 Avenue Dermatology · Physician-led, direct-pay dermatology in Nashville, TN</p>
          <p>Information on this site is general and not a substitute for an individual medical evaluation. Photography is illustrative.</p>
        </div>
      </footer>
    </>
  );
}
