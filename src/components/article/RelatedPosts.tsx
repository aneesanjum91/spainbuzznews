import Link from "next/link";
import type { Article } from "@/data/articles";
import { LiveAdSlot } from "@/components/shared/LiveAdSlot";

export function RelatedPosts({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  const renderCard = (article: Article) => (
    <article key={article.slug}>
      <Link href={`/${article.slug}`} className="article-related-image">
        <img src={article.image} alt={article.title} loading="lazy" />
      </Link>
      <span className="article-related-date">
        <i className="fa fa-calendar-days" aria-hidden="true" />
        {article.date}
      </span>
      <h3>
        <Link href={`/${article.slug}`}>{article.title}</Link>
      </h3>
    </article>
  );

  return (
    <section className="article-related" aria-labelledby="article-related-title">
      <h2 id="article-related-title" className="article-related-title">
        También te puede gustar
      </h2>
      <div className="article-related-grid">
        {articles.slice(0, 2).map(renderCard)}
        <LiveAdSlot
          pageType="article"
          position="related-overlay"
          className="article-related-ad"
        />
        {articles.slice(2, 3).map(renderCard)}
      </div>
    </section>
  );
}
