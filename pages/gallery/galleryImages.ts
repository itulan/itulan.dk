const galleryFiles = import.meta.glob(
  "@assets/img/gallery_*/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  {
    eager: true,
    import: "default",
    query: {
      w: "250;500;750;1000;1500;2000",
      format: "webp",
      as: "srcset",
    },
  },
) as Record<string, string>;

function titleFromSlug(slug: string) {
  return slug
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function titleFromFilename(filename: string) {
  return titleFromSlug(filename.replace(/\.[^.]+$/, "").replace(/_\d+$/, ""));
}

export type GalleryCollectionImage = {
  title: string;
  srcSet: string;
};

export type GalleryCollection = {
  slug: string;
  title: string;
  path: string;
  images: GalleryCollectionImage[];
  cover?: string;
};

export type GalleryCollections = Record<string, GalleryCollection>;

const collections: GalleryCollections = Object.entries(galleryFiles).reduce(
  (result: GalleryCollections, [path, srcSet]) => {
    const match = path.match(/^.*\/gallery_([^/]+)\/([^/]+)$/);

    if (!match) {
      console.error("Did not match path", path);
      return result;
    }

    const slug = match[1].toLowerCase();
    const filename = match[2];

    if (!result[slug]) {
      result[slug] = {
        slug,
        title: titleFromSlug(slug),
        path: `/gallery/${slug}`,
        images: [],
      };
    }

    result[slug].images.push({
      title: titleFromFilename(filename),
      srcSet,
    });

    return result;
  },
  {},
);

Object.values(collections).forEach((collection) => {
  collection.images.sort((a, b) => a.title.localeCompare(b.title));
  collection.cover = collection.images[0] && collection.images[0].srcSet;
});

export function getGalleryCollections() {
  return Object.values(collections).sort((a, b) =>
    a.title.localeCompare(b.title),
  );
}

export function getGalleryCollection(
  slug: string,
): GalleryCollection | null | undefined {
  return collections[slug];
}
