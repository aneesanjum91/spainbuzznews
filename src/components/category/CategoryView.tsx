import Link from "next/link";
import type { Article } from "@/data/articles";
import type { Category } from "@/data/categories";
import { ArticleSidebar } from "@/components/article/ArticleSidebar";
import { CategoryBadge } from "@/components/shared/CategoryBadge";
import { HomeNewsletterSection } from "@/components/home/HomeNewsletterSection";
import { CategoryCarousel } from "./CategoryCarousel";

export function CategoryView({ category, articles }: { category: Category; articles: Article[] }) {
  const slides = articles.slice(0, 4);
  const remaining = articles.slice(4, 9);
  const posts = [...remaining, ...articles.slice(0, Math.max(0, 5 - remaining.length))].slice(0, 5);

  return (
    <>
      <section className="category-hero" style={{ borderBottomColor: category.color }}>
        <div className="site-container">
          <h1 className="category-hero-title">{category.name}</h1>
          <nav className="category-breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{category.name}</span>
          </nav>
        </div>
      </section>

      <section className="site-container category-template">
        <div className="category-layout">
          <div className="category-main">
            <CategoryCarousel articles={slides} />

            {posts.length > 0 ? (
              <div className="category-post-list">
                {posts.map((article) => (
                  <article className="category-post-card" key={article.slug}>
                    <Link href={`/${article.slug}`} className="category-post-image">
                      <img src={article.image} alt={article.title} loading="lazy" />
                    </Link>
                    <div className="category-post-body">
                      <CategoryBadge
                        slug={article.category}
                        name={article.categoryName}
                        color={article.categoryColor}
                      />
                      <h2>
                        <Link href={`/${article.slug}`}>{article.title}</Link>
                      </h2>
                      <div className="category-post-meta">
                        <span>
                          <i className="fa fa-user-o" aria-hidden="true" />
                          {article.author}
                        </span>
                        <span>
                          <i className="fa fa-calendar-days" aria-hidden="true" />
                          {article.date}
                        </span>
                      </div>
                      <p className="category-post-excerpt">{article.excerpt}</p>
                      <Link href={`/${article.slug}`} className="category-readmore">
                        Continuar leyendo
                        <i className="fa fa-arrow-right" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="category-empty">No hay noticias publicadas en esta categoría todavía.</p>
            )}
          </div>

          <aside className="article-sidebar category-sidebar" aria-label="Barra lateral">
            <ArticleSidebar />
          </aside>
        </div>
      </section>

      <HomeNewsletterSection />
    </>
  );
}
