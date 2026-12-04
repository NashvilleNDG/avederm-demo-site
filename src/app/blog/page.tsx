import type { Metadata } from "next";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Footer from "@/components/Footer";
import PostCard from "@/components/blog/PostCard";
import { POSTS } from "@/lib/posts";
import { SITE } from "@/lib/site";

const title = "The Journal | Skin Health Notes from Avenue Dermatology, Nashville";
const description =
  "Practical, unhurried notes on skin health from Avenue Dermatology in Midtown Nashville: skin self-checks, sun protection and what a direct-pay visit looks like.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title, description, siteName: SITE.name },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE.url}/blog#blog`,
  name: "The Journal",
  url: `${SITE.url}/blog`,
  description,
  publisher: { "@id": `${SITE.url}/#clinic` },
  blogPost: POSTS.map((p) => ({
    "@type": "BlogPosting",
    headline: `${p.title} ${p.titleEm}`,
    url: `${SITE.url}/blog/${p.slug}`,
    datePublished: p.date,
    image: `${SITE.url}${p.image}`,
  })),
};

export default function BlogIndex() {
  const [first, ...rest] = POSTS;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <main id="main" className="journal">
        <header className="journal-head">
          <p className="eyebrow">The Journal</p>
          <h1 className="display journal-title">
            <span className="hl">
              <span>Notes on skin,</span>
            </span>{" "}
            <span className="hl">
              <em>sun and good care.</em>
            </span>
          </h1>
          <p className="lead journal-lede">
            Short, practical reading from our Midtown practice. No jargon, no scare tactics, just clear information to
            help you look after your skin.
          </p>
        </header>

        <section className="journal-feature" aria-label="Latest">
          <PostCard post={first} featured />
        </section>

        <section className="journal-grid-wrap" aria-label="More articles">
          <ul className="journal-grid" data-reveal="fade" data-stagger>
            {rest.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer home={false} />
    </>
  );
}
