import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollTop } from "@/components/shared/ScrollTop";

export const metadata: Metadata = {
  title: "Darpan | Noticias y actualidad en español",
  description:
    "Portal de noticias de actualidad: mundo, política, negocios, deportes, salud, espectáculos, ciencia y estilo de vida.",
  metadataBase: new URL("https://darpan.local"),
  openGraph: {
    locale: "es_ES",
    title: "Darpan | Noticias y actualidad en español",
    description: "Las noticias más relevantes, con contexto y rigor periodístico.",
    type: "website",
  },
  icons:{
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main className="site-main">{children}</main>
        <Footer />
        <ScrollTop />
      </body>
    </html>
  );
}
