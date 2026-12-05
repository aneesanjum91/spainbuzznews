"use client";

import { useMemo, useState } from "react";
import { Copy, Search } from "lucide-react";
import { toast } from "sonner";
import { useDashboard } from "@/components/dashboard/DashboardStore";

export default function DashboardMediaPage() {
  const { posts } = useDashboard();
  const [query, setQuery] = useState("");

  const mediaItems = useMemo(() => {
    const seen = new Set<string>();
    const list: { src: string; title: string; category: string }[] = [];
    for (const post of posts) {
      if (seen.has(post.image)) continue;
      seen.add(post.image);
      list.push({ src: post.image, title: post.title, category: post.categoryName });
    }
    const q = query.trim().toLocaleLowerCase("es");
    if (!q) return list;
    return list.filter(
      (item) =>
        item.src.toLocaleLowerCase("es").includes(q) ||
        item.title.toLocaleLowerCase("es").includes(q) ||
        item.category.toLocaleLowerCase("es").includes(q),
    );
  }, [posts, query]);

  const copyPath = async (src: string) => {
    try {
      await navigator.clipboard.writeText(src);
      toast.success("Ruta copiada al portapapeles.");
    } catch {
      toast.error("No se pudo copiar la ruta.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar imagen por nombre o categoría…"
            className="w-full rounded-lg border border-[#1f2024] bg-[#0b0b0d] pl-9 pr-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#009eed] focus:outline-none"
          />
        </div>
        <span className="text-xs text-zinc-400">{mediaItems.length} archivos multimedia</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {mediaItems.map((item) => (
          <div
            key={item.src}
            className="group rounded-xl border border-[#1f2024] bg-[#0b0b0d] overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] bg-zinc-950 overflow-hidden">
              <img
                src={item.src}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-3 flex-1 flex flex-col justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-white line-clamp-1">{item.title}</p>
                <p className="text-[11px] font-mono text-zinc-500 truncate mt-0.5">{item.src}</p>
              </div>
              <button
                type="button"
                onClick={() => copyPath(item.src)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1f2024] bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-200 hover:border-[#009eed] hover:text-white transition-colors cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copiar ruta</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
