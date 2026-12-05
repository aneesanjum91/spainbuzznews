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
  const isDashboard = pathname?.startsWith("/dashboard");

  if (isDashboard) {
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
