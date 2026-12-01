import vikeReact from "vike-react/config";
import type { Config } from "vike/types";

// Default config (can be overridden by pages)
// https://vike.dev/config

export default {
  // https://vike.dev/head-tags
  title: "ITU LAN",
  description:
    "ITU LAN is a biannual LAN event hosted at the IT University of Copenhagen.",

  viewport: "responsive",
  htmlAttributes: {
    "data-theme": "itulan",
  },

  passToClient: ["locale"],
  extends: [vikeReact],
  prerender: true,
} satisfies Config;
