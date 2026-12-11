import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import type { ManifestOptions } from "@unplugin-pwa/core";
import { VitePWA } from "@unplugin-pwa/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import vike from "vike/plugin";
import { defineConfig } from "vite";
import { adapter, analyzer } from "vite-bundle-analyzer";
import { imagetools } from "vite-imagetools";
import Sitemap from "vite-plugin-sitemap";

const production = process.env.NODE_ENV?.toLowerCase() === "production";
const analyze =
  process.env.ANALYZE_BUNDLE !== undefined &&
  process.env.ANALYZE_BUNDLE.toLowerCase() !== "false";
const hostname = process.env.HOST_NAME || "http://localhost";
const rawBase = process.env.BASE_URL || "/";
const baseWithTrail = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;
const baseWithOutTrail = rawBase.endsWith("/")
  ? rawBase.slice(0, rawBase.length - 1)
  : rawBase;

console.log("Detected hosting at:", hostname + baseWithTrail);

const robots = [
  // search indexes
  {
    userAgent: [
      "Googlebot",
      "Bingbot",
      "Applebot",
      "DuckDuckBot",
      "Slurp",
      "archive.org_bot", // internet archive / wayback machine
    ],
    allow: ["/"],
  },
  // allow AI to SEARCH site, not train from the data
  {
    userAgent: [
      "OAI-SearchBot",
      "ChatGPT-User",
      "Claude-SearchBot",
      "Claude-User",
      "PerplexityBot",
      "Perplexity-User",
    ],
    allow: ["/"],
  },
  // specifically disallow training on our website
  {
    userAgent: [
      "GPTBot",
      "ClaudeBot",
      "Meta-ExternalAgent",
      "Amazonbot",
      "Bytespider",
      "cohere-ai",
      "Google-Extended",
      "Applebot-Extended",
    ],
    disallow: ["/"],
  },
  // deny-by-default any unknown SEO robot
  {
    userAgent: ["*"],
    disallow: ["/"],
  },
].flatMap((path) => {
  const arr = [];
  for (const userAgent of path.userAgent) {
    arr.push({ userAgent, allow: path.allow, disallow: path.disallow });
  }
  return arr;
});

const pwaManifest = {
  name: "ITU LAN",
  short_name: "ITU LAN",
  description:
    "ITU LAN is a biannual LAN event hosted at the IT University of Copenhagen.",
  theme_color: "#031d45",
  background_color: "#031d45",
  display: "standalone",
  start_url: hostname + baseWithTrail,
  icons: [
    { src: "pwa-64x64.png", sizes: "64x64", type: "image/png" },
    { src: "pwa-192x192.png", sizes: "192x192", type: "image/png" },
    { src: "pwa-512x512.png", sizes: "512x512", type: "image/png" },
    {
      src: "maskable-icon-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ],
} satisfies Partial<ManifestOptions>;

export default defineConfig({
  base: baseWithTrail,
  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()],
    }),
    vike(),
    imagetools(),
    tailwindcss(),
    Sitemap({
      hostname,
      basePath: baseWithOutTrail,
      changefreq: {
        "/": "monthly",
        "/gallery": "yearly",
        "/information": "yearly",
        "/partner": "yearly",
        "/schedule": "monthly",
        "/sponsors": "monthly",
        "/tickets": "monthly",
        "/tournaments": "monthly",
      },
      priority: {
        "/": 1,
        "/gallery": 0.1,
        "/information": 0.3,
        "/partner": 0.2,
        "/schedule": 0.7,
        "/sponsors": 0.3,
        "/tickets": 0.7,
        "/tournaments": 0.5,
      },
      i18n: {
        defaultLanguage: "en",
        includeDefaultLanguageInURL: false,
        languages: ["en" /*, "da" */],
        strategy: "prefix_except_default",
      },
      generateRobotsTxt: true,
      robots,
      outDir: "dist/client",
      dynamicRoutes: [
        "/",
        "/gallery",
        "/gallery/tournaments",
        "/gallery/vibes",
        "/information",
        "/partner",
        "/schedule",
        "/sponsors",
        "/tickets",
        "/tournaments",
      ],
    }),
    VitePWA({
      swType: "module",
      registerType: "autoUpdate",
      injectRegister: false,
      manifest: false,
      includeAssets: [
        "pwa-64x64.png",
        "pwa-192x192.png",
        "pwa-512x512.png",
        "web_thumbnail.jpeg",
      ],
      devOptions: {
        enabled: true,
      },
      generateSW: {
        navigateFallback: null,
        globDirectory: "dist/client",
        globPatterns: [
          "assets/**/*.{js,css,png,jpg,jpeg,svg,webp}",
          "*.{js,ico,png,jpg,jpeg,svg,webp,webmanifest}",
        ],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: {
              cacheName: "vike-ssr-pages",
              networkTimeoutSeconds: 3,
              expiration: {
                maxAgeSeconds: 60 * 60 * 24 * 7, // 7 days
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: ({ url }) =>
              url.pathname.endsWith("index.pageContext.json"),
            handler: "NetworkFirst",
            options: {
              cacheName: "vike-page-context",
              networkTimeoutSeconds: 3,
              expiration: {
                maxAgeSeconds: 60 * 60 * 24 * 7, // 7 days
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
    {
      name: "vike-pwa-finalize",
      enforce: "post",
      closeBundle() {
        const distDir = path.resolve("dist");
        const clientDir = path.resolve("dist/client");

        if (
          !fs.existsSync(clientDir) ||
          !fs.existsSync(path.join(distDir, "server"))
        ) {
          return;
        }

        for (const file of fs.readdirSync(distDir)) {
          if (
            file.startsWith("sw-") ||
            file === "sw.js" ||
            file.startsWith("workbox-")
          ) {
            fs.renameSync(path.join(distDir, file), path.join(clientDir, file));
          }
        }

        fs.writeFileSync(
          path.join(clientDir, "manifest.webmanifest"),
          JSON.stringify(pwaManifest, null, 2),
        );
      },
    },
    analyze
      ? adapter(
          analyzer({
            analyzerMode: "static",
          }),
        )
      : undefined,
  ],
  build: {
    minify: production ? "oxc" : false,
    sourcemap: production,
    license: {
      fileName: ".licenses.json",
    },
    rolldownOptions: {
      external: ["archive/**/*"],
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "components"),
      "@assets": path.resolve(import.meta.dirname, "assets"),
    },
  },
});
