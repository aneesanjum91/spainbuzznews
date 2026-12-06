"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SiteChrome({
  header,
  footer,
  scrollTop,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  scrollTop: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isIsolatedRoute =
    pathname?.startsWith("/dashboard") || pathname?.startsWith("/auth");

  if (isIsolatedRoute) {
    return <>{children}</>;
  }

  return (
    <>
      {header}
      <main className="site-main">{children}</main>
      {footer}
      {scrollTop}
    </>
  );
}
