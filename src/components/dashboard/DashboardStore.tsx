"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { articles as seedArticles, type Article } from "@/data/articles";
import { categories as seedCategories, type Category } from "@/data/categories";

export type DashboardSettings = {
  siteTitle: string;
  siteDescription: string;
  breakingTickerEnabled: boolean;
  commentsEnabled: boolean;
  articlesPerPage: number;
};

type DashboardContextValue = {
  posts: Article[];
  categories: Category[];
  settings: DashboardSettings;
  addPost: (post: Article) => void;
  updatePost: (slug: string, updated: Partial<Article>) => void;
  deletePost: (slug: string) => void;
  addCategory: (category: Category) => void;
  updateCategory: (slug: string, updated: Partial<Category>) => void;
  deleteCategory: (slug: string) => void;
  updateSettings: (updated: Partial<DashboardSettings>) => void;
};

const DashboardContext = createContext<DashboardContextValue | null>(null);

const initialSettings: DashboardSettings = {
  siteTitle: "Darpan | Noticias y actualidad en español",
  siteDescription:
    "Portal de noticias de actualidad: mundo, política, negocios, deportes, salud, espectáculos, ciencia y estilo de vida.",
  breakingTickerEnabled: true,
  commentsEnabled: true,
  articlesPerPage: 12,
};

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Article[]>(seedArticles);
  const [categories, setCategories] = useState<Category[]>(seedCategories);
  const [settings, setSettings] = useState<DashboardSettings>(initialSettings);

  const addPost = (post: Article) => {
    setPosts((current) => [post, ...current]);
  };

  const updatePost = (slug: string, updated: Partial<Article>) => {
    setPosts((current) =>
      current.map((item) => (item.slug === slug ? { ...item, ...updated } : item)),
    );
  };

  const deletePost = (slug: string) => {
    setPosts((current) => current.filter((item) => item.slug !== slug));
  };

  const addCategory = (category: Category) => {
    setCategories((current) => [category, ...current]);
  };

  const updateCategory = (slug: string, updated: Partial<Category>) => {
    setCategories((current) =>
      current.map((item) => (item.slug === slug ? { ...item, ...updated } : item)),
    );
  };

  const deleteCategory = (slug: string) => {
    setCategories((current) => current.filter((item) => item.slug !== slug));
  };

  const updateSettings = (updated: Partial<DashboardSettings>) => {
    setSettings((current) => ({ ...current, ...updated }));
  };

  return (
    <DashboardContext.Provider
      value={{
        posts,
        categories,
        settings,
        addPost,
        updatePost,
        deletePost,
        addCategory,
        updateCategory,
        deleteCategory,
        updateSettings,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error("useDashboard debe usarse dentro de DashboardProvider");
  }
  return ctx;
}
