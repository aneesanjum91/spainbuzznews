"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";
import type { Article } from "@/data/articles";
import { authors } from "@/data/authors";
import { useDashboard } from "./DashboardStore";

function slugifyEs(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function PostForm({ initialPost }: { initialPost?: Article }) {
  const router = useRouter();
  const { categories, addPost, updatePost } = useDashboard();
  const isEditing = Boolean(initialPost);

  const [title, setTitle] = useState(initialPost?.title ?? "");
  const [slug, setSlug] = useState(initialPost?.slug ?? "");
  const [categorySlug, setCategorySlug] = useState(initialPost?.category ?? categories[0]?.slug ?? "world");
  const [authorSlug, setAuthorSlug] = useState(initialPost?.author ?? authors[0]?.slug ?? "admin");
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? "");
  const [image, setImage] = useState(initialPost?.image ?? "/assets/uploads/2018/12/20.jpg");
  const [tagsText, setTagsText] = useState(initialPost?.tags.join(", ") ?? "actualidad");
  const [contentText, setContentText] = useState(
    initialPost
      ? initialPost.body
          .filter((block) => block.type === "paragraph" || block.type === "heading" || block.type === "quote")
          .map((block) => ("text" in block ? block.text : ""))
          .join("\n\n")
      : "",
  );

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!isEditing) {
      setSlug(slugifyEs(value));
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      toast.error("El titular es obligatorio.");
      return;
    }

    const finalSlug = slug.trim() || slugifyEs(title);
    const selectedCategory = categories.find((c) => c.slug === categorySlug) ?? categories[0];
    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const paragraphs = contentText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((text) => ({ type: "paragraph" as const, text }));

    if (isEditing && initialPost) {
      updatePost(initialPost.slug, {
        title: title.trim(),
        slug: finalSlug,
        excerpt: excerpt.trim() || `${title.trim()}.`,
        category: selectedCategory.slug,
        categoryName: selectedCategory.name,
        categoryColor: selectedCategory.color,
        author: authorSlug,
        image: image.trim() || initialPost.image,
        tags: tags.length ? tags : ["actualidad"],
        body: paragraphs.length ? paragraphs : initialPost.body,
      });
      toast.success("Noticia actualizada correctamente (modo local).");
      router.push("/dashboard/posts");
      return;
    }

    const newArticle: Article = {
      slug: finalSlug,
      title: title.trim(),
      excerpt: excerpt.trim() || `${title.trim()}. Información actualizada de la redacción.`,
      category: selectedCategory.slug,
      categoryName: selectedCategory.name,
      categoryColor: selectedCategory.color,
      author: authorSlug,
      date: "5 de diciembre de 2026",
      image: image.trim() || "/assets/uploads/2018/12/20.jpg",
      readMinutes: Math.max(2, Math.ceil(contentText.split(/\s+/).length / 180)),
      views: 0,
      comments: 0,
      tags: tags.length ? tags : ["actualidad"],
      body:
        paragraphs.length > 0
          ? paragraphs
          : [{ type: "paragraph", text: `${title.trim()} — desarrollo de la noticia.` }],
    };

    addPost(newArticle);
    toast.success("Noticia creada en el estado local.");
    router.push("/dashboard/posts");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/posts"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver a noticias</span>
        </Link>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#009eed] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0086c9] transition-colors cursor-pointer"
        >
          <Save className="h-4 w-4" />
          <span>{isEditing ? "Guardar cambios" : "Publicar noticia"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5 rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
              Titular *
            </label>
            <input
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Escribe el titular de la noticia…"
              required
              className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
              Slug (URL)
            </label>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="titular-de-la-noticia"
              className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-300 placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
              Entradilla / Resumen
            </label>
            <textarea
              rows={3}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Breve resumen periodístico para tarjetas y SEO…"
              className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
              Cuerpo de la noticia (separa párrafos con doble salto de línea)
            </label>
            <textarea
              rows={12}
              value={contentText}
              onChange={(e) => setContentText(e.target.value)}
              placeholder="Redacta el contenido completo de la noticia…"
              className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5 space-y-4">
            <h2 className="!m-0 !text-sm !font-semibold !text-white">Clasificación</h2>

            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Categoría</label>
              <select
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Autor</label>
              <select
                value={authorSlug}
                onChange={(e) => setAuthorSlug(e.target.value)}
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              >
                {authors.map((author) => (
                  <option key={author.slug} value={author.slug}>
                    {author.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Etiquetas (separadas por coma)</label>
              <input
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="actualidad, política"
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5 space-y-4">
            <h2 className="!m-0 !text-sm !font-semibold !text-white">Imagen destacada</h2>
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">Ruta o URL de imagen</label>
              <input
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="/assets/uploads/2018/12/20.jpg"
                className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
              />
            </div>
            {image && (
              <div className="overflow-hidden rounded-lg border border-[#1f2024] bg-zinc-950 aspect-[16/10]">
                <img
                  src={image}
                  alt="Vista previa"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
