import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useState, type ReactNode } from "react";
import { ZONES, type ZoneId } from "../lib/studio";
import { ClientOnly, useLocation } from "@tanstack/react-router";
import { SiteNav } from "../components/SiteNav";
import { LivePlayer } from "../components/LivePlayer";

const PodcastRoom = lazy(() => import("../components/PodcastRoom"));

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (l) => l.pathname });
  const [explore, setExplore] = useState(false);
  const [focus, setFocus] = useState<ZoneId | null>(null);
  useEffect(() => { setFocus(null); setExplore(false); }, [pathname]);
  const zone = ZONES.find((z) => z.id === focus);
  const pick = (id: ZoneId) => { setFocus(id); setExplore(true); };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="fixed inset-0 z-0">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <PodcastRoom path={pathname} focus={focus} onPick={pick} />
          </Suspense>
        </ClientOnly>
        <div className={`studio-shade pointer-events-none absolute inset-0 transition-opacity duration-700 ${explore ? "opacity-0" : "opacity-100"}`} />
      </div>
      <SiteNav explore={explore} onExplore={() => { setExplore(!explore); setFocus(explore ? null : "mesa"); }} />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div className={`relative z-10 transition-opacity duration-500 ${explore ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        <Outlet />
      </div>

      {explore && (
        <div className="fixed inset-x-3 bottom-24 z-40 mx-auto max-w-3xl space-y-3">
          {zone && (
            <div key={zone.id} className="glass animate-in fade-in slide-in-from-bottom-2 rounded-2xl p-4 shadow-glow">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Rincón del estudio</p>
              <h3 className="mt-1 font-display text-lg font-bold">{zone.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{zone.text}</p>
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-1.5">
            {ZONES.map((z) => (
              <button key={z.id} onClick={() => setFocus(z.id)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${focus === z.id ? "bg-gradient-brand text-primary-foreground" : "glass hover:text-primary"}`}>
                {z.label}
              </button>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground">Toca cualquier objeto o persona del estudio para acercarte.</p>
        </div>
      )}
      <LivePlayer />
    </QueryClientProvider>
  );
}
