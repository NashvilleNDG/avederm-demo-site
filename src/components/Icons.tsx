import { SITE } from "@/lib/site";

export function MailIcon() {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M4 7.5l8 5.5 8-5.5" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" className="ico-fill" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.6 3.8h2.6l1.4 4-2 1.3a11 11 0 0 0 6.3 6.3l1.3-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.6 6a2 2 0 0 1 2-2.2z" />
    </svg>
  );
}

export function PhoneLink({ className = "" }: { className?: string }) {
  return (
    <a className={`ilink ${className}`} href={`tel:${SITE.phoneE164}`}>
      <PhoneIcon />
      <span className="ulink">{SITE.phone}</span>
    </a>
  );
}

export function EmailLink({ className = "" }: { className?: string }) {
  return (
    <a className={`ilink ${className}`} href={`mailto:${SITE.email}`}>
      <MailIcon />
      <span className="ulink">{SITE.email}</span>
    </a>
  );
}

export function InstagramLink({ className = "" }: { className?: string }) {
  return (
    <a
      className={`ilink ilink--icon ${className}`}
      href={SITE.instagram}
      target="_blank"
      rel="noopener"
      aria-label="Avenue Dermatology on Instagram (opens in a new tab)"
      title="Instagram"
    >
      <InstagramIcon />
    </a>
  );
}
