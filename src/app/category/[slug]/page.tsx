import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { getArticlesByCategory, getPopularArticles } from "@/data/articles";
import { CategoryView } from "@/components/category/CategoryView";

export const instant = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  return { title: `${category.name} | Darpan`, description: category.description };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "music") redirect("/category/showbiz");
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const items = slug === "trending" ? getPopularArticles(12) : getArticlesByCategory(slug);

  return <CategoryView category={category} articles={items} />;
}
