import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import Footer from "@/components/Footer";
import PostCard from "@/components/blog/PostCard";
import { POSTS, formatDate, getPost, type Block } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const title = `${post.title} ${post.titleEm} | Avenue Dermatology Journal`;
  return {
    title,
    description: post.dek,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title,
      description: post.dek,
      siteName: SITE.name,
      publishedTime: post.date,
      images: [{ url: post.image, width: 1800, alt: post.imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description: post.dek, images: [post.image] },
  };
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return <p key={i}>{b.text}</p>;
          case "h":
            return (
              <h2 key={i} className="display">
                {b.text}
              </h2>
            );
          case "list":
            return (
              <ul key={i} className={b.items.some((x) => x.k) ? "art-keys" : "art-list"}>
                {b.items.map((x, j) => (
                  <li key={j}>
                    {x.k && <strong>{x.k}</strong>}
                    <span>{x.text}</span>
                  </li>
                ))}
              </ul>
            );
          case "img":
            return (
              <figure key={i} className={`art-fig${b.wide ? " art-fig--wide" : ""}`}>
                <div className="art-fig-media" data-reveal="image">
                  <Image src={b.src} alt={b.alt} fill sizes={b.wide ? "(max-width: 900px) 100vw, 1100px" : "(max-width: 900px) 100vw, 720px"} quality={70} />
                </div>
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case "quote":
            return (
              <blockquote key={i} className="art-quote">
                <p>{b.text}</p>
              </blockquote>
            );
          case "note":
            return (
              <p key={i} className="art-note">
                {b.text}
              </p>
            );
        }
      })}
    </>
  );
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = POSTS.filter((p) => p.slug !== post.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${SITE.url}/blog/${post.slug}#article`,
        headline: `${post.title} ${post.titleEm}`,
        description: post.dek,
        image: `${SITE.url}${post.image}`,
        datePublished: post.date,
        dateModified: post.date,
        url: `${SITE.url}/blog/${post.slug}`,
        mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
        articleSection: post.category,
        author: { "@type": "Organization", name: SITE.name, url: SITE.url },
        publisher: { "@type": "MedicalClinic", "@id": `${SITE.url}/#clinic`, name: SITE.name, url: SITE.url },
        isPartOf: { "@id": `${SITE.url}/blog#blog` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE.url}/blog` },
          { "@type": "ListItem", position: 3, name: `${post.title} ${post.titleEm}`, item: `${SITE.url}/blog/${post.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <main id="main" className="art">
        <header className="art-head">
          <nav aria-label="Breadcrumb" className="art-crumbs">
            <a className="ulink" href="/blog">
              The Journal
            </a>
            <span aria-hidden="true">/</span>
            <span>{post.category}</span>
          </nav>
          <h1 className="display art-title">
            <span className="hl">
              <span>{post.title}</span>
            </span>{" "}
            <span className="hl">
              <em>{post.titleEm}</em>
            </span>
          </h1>
          <p className="art-dek">{post.dek}</p>
          <p className="art-meta">
            <span>By {SITE.name}</span>
            <i aria-hidden="true" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <i aria-hidden="true" />
            <span>{post.minutes} min read</span>
          </p>
        </header>

        <div className="art-hero">
          <Image src={post.image} alt={post.imageAlt} fill sizes="100vw" quality={70} preload />
        </div>

        <article className="art-body">
          <Body blocks={post.blocks} />
          <aside className="art-cta" aria-label="Book a visit">
            <p className="display">
              Questions about <em>your skin?</em>
            </p>
            <p>Book online any time. Every price is listed before you book.</p>
            <a className="btn btn--gold" href={SITE.booking} target="_blank" rel="noopener" data-magnetic>
              <span>Book a visit</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </aside>
        </article>

        <section className="art-more" aria-labelledby="more-title">
          <div className="art-more-head">
            <h2 id="more-title" className="display h2" data-reveal="lines">
              Keep <em>reading.</em>
            </h2>
            <a className="ulink ulink--arrow" href="/blog">
              All articles <span aria-hidden="true">→</span>
            </a>
          </div>
          <ul className="journal-grid">
            {more.map((p) => (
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
