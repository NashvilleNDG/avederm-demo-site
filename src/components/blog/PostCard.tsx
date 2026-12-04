import Image from "next/image";
import { formatDate, type Post } from "@/lib/posts";

export default function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={`pc${featured ? " pc--featured" : ""}`}>
      <a href={`/blog/${post.slug}`} className="pc-link">
        <div className="pc-media" {...(featured ? {} : { "data-reveal": "image" })}>
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            sizes={featured ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 100vw, 33vw"}
            quality={70}
            preload={featured}
          />
        </div>
        <div className="pc-body">
          <p className="pc-meta">
            <span>{post.category}</span>
            <i aria-hidden="true" />
            <span>{post.minutes} min read</span>
          </p>
          <h2 className="pc-title">
            {post.title} <em>{post.titleEm}</em>
          </h2>
          {featured && <p className="pc-dek">{post.dek}</p>}
          <p className="pc-foot">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="ulink--arrow pc-read" aria-hidden="true">
              Read <span>→</span>
            </span>
          </p>
        </div>
      </a>
    </article>
  );
}
