"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useDashboard } from "@/components/dashboard/DashboardStore";

export default function DashboardCategoriesPage() {
  const { categories, posts, addCategory, deleteCategory } = useDashboard();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [color, setColor] = useState("#009eed");
  const [description, setDescription] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;

    const cleanSlug =
      slug.trim() ||
      name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");

    if (categories.some((cat) => cat.slug === cleanSlug)) {
      toast.error("Ya existe una categoría con ese slug.");
      return;
    }

    addCategory({
      slug: cleanSlug,
      name: name.trim(),
      color,
      count: 0,
      description: description.trim() || `Noticias de ${name.trim()}.`,
    });

    setName("");
    setSlug("");
    setDescription("");
    toast.success("Categoría creada en el estado local.");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section className="rounded-xl border border-[#1f2024] bg-[#0b0b0d] p-5 h-fit">
        <h2 className="!m-0 !text-base !font-semibold !text-white mb-4">Nueva categoría</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Nombre *</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Tecnología"
              required
              className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Slug (opcional)</label>
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="tecnologia"
              className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Color de etiqueta</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-9 w-12 rounded border border-[#1f2024] bg-zinc-950 cursor-pointer"
              />
              <span className="text-xs font-mono text-zinc-300">{color}</span>
            </div>
          </div>
          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Descripción</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Breve descripción de la sección…"
              className="w-full rounded-lg border border-[#1f2024] bg-zinc-950 px-3 py-2 text-sm text-white focus:border-[#009eed] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#009eed] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0086c9] transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Añadir categoría</span>
          </button>
        </form>
      </section>

      <section className="lg:col-span-2 rounded-xl border border-[#1f2024] bg-[#0b0b0d] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#1f2024]">
          <h2 className="!m-0 !text-base !font-semibold !text-white">
            Categorías del portal ({categories.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900/70 text-xs uppercase text-zinc-400 border-b border-[#1f2024]">
              <tr>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Slug</th>
                <th className="px-4 py-3 font-medium">Noticias</th>
                <th className="px-4 py-3 font-medium text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f2024]">
              {categories.map((cat) => {
                const count = posts.filter((p) => p.category === cat.slug).length || cat.count;
                return (
                  <tr key={cat.slug} className="hover:bg-zinc-900/40">
                    <td className="px-4 py-3">
                      <span
                        style={{ backgroundColor: cat.color }}
                        className="inline-block rounded px-2.5 py-0.5 text-xs font-semibold uppercase text-white"
                      >
                        {cat.name}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-zinc-400">{cat.slug}</td>
                    <td className="px-4 py-3 text-zinc-300">{count}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          deleteCategory(cat.slug);
                          toast.success(`Categoría "${cat.name}" eliminada.`);
                        }}
                        className="rounded p-1.5 text-zinc-400 hover:bg-red-950/60 hover:text-red-400 cursor-pointer"
                        title="Eliminar categoría"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
