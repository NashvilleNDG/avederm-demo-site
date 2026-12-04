import { SITE } from "@/lib/site";

export function MailIcon() {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M4 7.5l8 5.5 8-5.5" />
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

const TIKTOK =
  "M13.4 5h2.3c.2 1.5 1.2 2.6 2.8 2.8v2.3c-1 0-2-.3-2.8-.8v4.5c0 2.3-1.8 4.1-4.1 4.1s-4.1-1.8-4.1-4.1 1.8-4.1 4.1-4.1h.6v2.3h-.6c-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8 1.8-.8 1.8-1.8z";

/** Social profiles as round badges in each platform's own colors (Instagram last). */
const socials = (uid: string) => [
  {
    name: "Facebook",
    href: SITE.facebook,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#1877F2" />
        <path
          fill="#fff"
          d="M15.2 8.1h-1.6c-.6 0-.9.3-.9.9v1.4h2.4l-.3 2.6h-2.1V19h-2.7v-6h-1.8v-2.6h1.8V8.7c0-2 1.2-3.1 3-3.1.9 0 1.7.1 2.2.2z"
        />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: SITE.youtube,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#FF0000" />
        <path fill="#fff" d="M9.8 8.3v7.4l6.2-3.7z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: SITE.tiktok,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#000" />
        <path fill="#25F4EE" d={TIKTOK} transform="translate(-0.6 -0.5)" />
        <path fill="#FE2C55" d={TIKTOK} transform="translate(0.6 0.5)" />
        <path fill="#fff" d={TIKTOK} />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: SITE.instagram,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <radialGradient id={`ig-grad-${uid}`} cx="0.3" cy="1.07" r="1.2">
            <stop offset="0" stopColor="#FDF497" />
            <stop offset="0.1" stopColor="#FDF497" />
            <stop offset="0.5" stopColor="#FD5949" />
            <stop offset="0.68" stopColor="#D6249F" />
            <stop offset="1" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <circle cx="12" cy="12" r="12" fill={`url(#ig-grad-${uid})`} />
        <g fill="none" stroke="#fff" strokeWidth="1.6">
          <rect x="6.6" y="6.6" width="10.8" height="10.8" rx="3.2" />
          <circle cx="12" cy="12" r="2.6" />
        </g>
        <circle cx="15.3" cy="8.7" r=".75" fill="#fff" />
      </svg>
    ),
  },
];

/** `uid` keeps each copy's Instagram gradient id unique on the page. */
export function SocialLinks({ uid, className = "" }: { uid: string; className?: string }) {
  return (
    <ul className={`social ${className}`} aria-label="Follow Avenue Dermatology">
      {socials(uid).map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener"
            aria-label={`Avenue Dermatology on ${s.name} (opens in a new tab)`}
            title={s.name}
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
