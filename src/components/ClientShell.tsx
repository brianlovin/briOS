"use client";

import { useSetAtom } from "jotai";
import { usePathname } from "next/navigation";
import { PropsWithChildren, Suspense, useLayoutEffect } from "react";
import { Toaster } from "sonner";

import { sidebarAtom } from "@/atoms/sidebar";
import { OutboundLinkTracker } from "@/components/analytics/OutboundLinkTracker";
import { BodyLock } from "@/components/BodyLock";
import { CommandMenu } from "@/components/CommandMenu";
import { MobileNavMenu } from "@/components/MobileNavMenu";

import { GlobalTopBar } from "./GlobalTopBar";

function SiteChrome() {
  return (
    <>
      <CommandMenu />
      <MobileNavMenu />
      <GlobalTopBar />
    </>
  );
}

function SiteChromeGate({ minimalHomepage }: { minimalHomepage: boolean }) {
  const pathname = usePathname();
  const setSidebarOpen = useSetAtom(sidebarAtom);
  const hideNavigation = minimalHomepage && pathname === "/";

  useLayoutEffect(() => {
    if (hideNavigation) setSidebarOpen(false);
  }, [hideNavigation, setSidebarOpen]);

  if (hideNavigation) return null;
  return <SiteChrome />;
}

export function ClientShell({
  children,
  minimalHomepage = false,
}: PropsWithChildren<{ minimalHomepage?: boolean }>) {
  return (
    <>
      <Toaster position="bottom-center" />
      <BodyLock />
      <OutboundLinkTracker />
      {minimalHomepage ? (
        // Dynamic routes cannot resolve the pathname during prerender.
        // The fallback keeps their navigation in the static shell; `/` and
        // other static routes resolve immediately and skip this fallback.
        <Suspense fallback={<SiteChrome />}>
          <SiteChromeGate minimalHomepage={minimalHomepage} />
        </Suspense>
      ) : (
        <SiteChrome />
      )}
      <main data-main-content className="relative isolate mx-auto flex min-h-svh w-full min-w-0">
        {children}
      </main>
    </>
  );
}
