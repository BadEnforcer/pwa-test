import { NextResponse } from "next/server";

function isAdminHost(host: string | null): boolean {
  if (!host) return false;
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return hostname.startsWith("admin.");
}

function buildServiceWorkerScript(cacheName: string): string {
  // Keep the SW tiny for “theory testing”: cache the app shell and static icons.
  // This is intentionally conservative to avoid surprising cache behavior while iterating.
  return `/* eslint-disable no-restricted-globals */
const CACHE_NAME = ${JSON.stringify(cacheName)};
const APP_SHELL = [
  "/",
  "/manifest.webmanifest",
  "/icons/consumer.svg",
  "/icons/admin.svg"
];

const logger = {
  info: (...args) => console.info("[sw]", ...args),
  warn: (...args) => console.warn("[sw]", ...args),
  error: (...args) => console.error("[sw]", ...args),
};

self.addEventListener("install", (event) => {
  logger.info("install", { CACHE_NAME });
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  logger.info("activate", { CACHE_NAME });
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => (key === CACHE_NAME ? Promise.resolve() : caches.delete(key))));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Only handle same-origin GET requests.
  if (request.method !== "GET") return;
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        return response;
      } catch (err) {
        logger.warn("fetch failed", { url: url.pathname });
        // Best-effort fallback: if navigation fails, serve cached root.
        if (request.mode === "navigate") {
          const fallback = await caches.match("/");
          if (fallback) return fallback;
        }
        throw err;
      }
    })()
  );
});
`;
}

export function GET(request: Request) {
  const host = request.headers.get("host");
  const admin = isAdminHost(host);

  const script = buildServiceWorkerScript(admin ? "pwa-admin-v1" : "pwa-consumer-v1");

  return new NextResponse(script, {
    headers: {
      "content-type": "application/javascript; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

