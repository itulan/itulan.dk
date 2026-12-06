import links from "./links";

export type Config = {
  links: typeof links;
  schedule_enabled: boolean;
  tickets_published: boolean;
  tournaments_published: boolean;
};

export default {
  links,
  schedule_enabled: false,
  tickets_published: false,
  tournaments_published: false,
} satisfies Config;
