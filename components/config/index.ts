import links from "./links";
import sponsors, { type Sponsor } from "./sponsors";

export type Config = {
  links: typeof links;
  schedule_enabled: boolean;
  sponsors: Sponsor[];
  tickets_published: boolean;
  tournaments_published: boolean;
};

export default {
  links,
  schedule_enabled: true,
  sponsors,
  tickets_published: true,
  tournaments_published: true,
} satisfies Config;
