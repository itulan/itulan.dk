import { getGalleryCollections } from "../galleryImages";

export async function onBeforePrerenderStart() {
  return getGalleryCollections().map((c) => c.path.replace(/\/+$/, ""));
}
