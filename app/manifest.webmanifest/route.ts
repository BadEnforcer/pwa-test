import { NextResponse } from "next/server";

function isAdminHost(host: string | null): boolean {
  if (!host) return false;
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return hostname.startsWith("admin.");
}

type WebManifestIcon = {
  src: string;
  sizes: string;
  type: string;
  purpose?: "any" | "maskable" | "monochrome" | "any maskable";
};

type WebManifest = {
  name: string;
  short_name: string;
  description: string;
  start_url: string;
  scope: string;
  display: "standalone";
  background_color: string;
  theme_color: string;
  icons: WebManifestIcon[];
};

export function GET(request: Request) {
  const host = request.headers.get("host");
  const admin = isAdminHost(host);

  const manifest: WebManifest = admin
    ? {
        name: "Admin App",
        short_name: "Admin",
        description: "Admin panel PWA",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#0b0b0d",
        theme_color: "#0b0b0d",
        icons: [
          {
            src: "/icons/admin.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
      }
    : {
        name: "Consumer App",
        short_name: "Consumer",
        description: "Consumer-facing PWA",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#ffffff",
        icons: [
          {
            src: "/icons/consumer.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
      };

  return NextResponse.json(manifest, {
    headers: {
      // Ensure browsers treat this as a manifest, and allow host-based responses.
      "content-type": "application/manifest+json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

