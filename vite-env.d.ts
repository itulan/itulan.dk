// Standard URL string output (e.g., ?w=800&format=webp&imagetools)
declare module "*&imagetools" {
  const src: string;
  export default src;
}

// Array of URLs (e.g., ?w=400;800&imagetools)
declare module "*&imagetools-list" {
  const srcs: string[];
  export default srcs;
}

// Metadata object (e.g. import meta from '@assets/photo.jpg?w=800&as=metadata&imagetools')
declare module "*&as=metadata&imagetools" {
  const metadata: import("vite-imagetools").OutputMetadata;
  export default metadata;
}

// Metadata object (e.g., ?as=metadata&imagetools)
declare module "*&as=picture&imagetools" {
  const picture: {
    img: { src: string; w: number; h: number };
    sources: Record<string, string>;
  };
  export default picture;
}
