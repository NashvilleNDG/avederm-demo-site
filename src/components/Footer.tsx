import { Logo } from "@/components/Header";
import { EmailLink, PhoneLink, SocialLinks } from "@/components/Icons";

/** Site footer. On pages other than the home page, section links point back to "/#…". */
export default function Footer({ home = true }: { home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-brand">
          <Logo tone="ink" className="logo--foot" />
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
            <div className="contact-links contact-links--sm">
              <PhoneLink />
              <EmailLink />
              <SocialLinks uid="foot" />
            </div>
          </div>
          <div>
            <h3>Explore</h3>
            <p className="foot-links">
              <a className="ulink" href={`${base}#services`}>
                Care &amp; pricing
              </a>
              <a className="ulink" href={`${base}#team`}>
                Care team
              </a>
              <a className="ulink" href={`${base}#faq`}>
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
  );
}
