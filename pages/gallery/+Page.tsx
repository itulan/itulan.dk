import { i18n, Links, useCustomPageContext } from "@/index";
import { getGalleryCollections } from "./galleryImages";

export default function Page() {
  const { locale } = useCustomPageContext();
  const collections = getGalleryCollections();

  return (
    <div className="mx-auto my-37.5 max-w-250 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <h1 className="mb-8" data-aos="fade-up">
        {i18n.getI18nText("page.gallery.title", locale)}
      </h1>
      <p
        className="mb-8 tracking-[initial]"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        {i18n.getI18nText("page.gallery.description", locale)}
      </p>

      <div className="mb-15 flex w-full max-w-full flex-row flex-wrap gap-6 p-5">
        {collections.map((collection, key) => (
          <Links.Link
            key={key}
            className="hover:border-secondary hover:shadow-hard hover:shadow-secondary focus:border-secondary focus:shadow-hard focus:shadow-secondary flex min-h-37.5 w-min min-w-fit items-center overflow-hidden border-2 border-solid border-white bg-black p-4.5 text-left text-white no-underline transition-[translate,border-color,box-shadow] duration-200 hover:-translate-1 focus:-translate-1"
            href={collection.path}
            data-aos="fade-up"
          >
            <span className="mr-4.5 block h-24 shrink-0 basis-24 overflow-hidden rounded-full border-2 border-solid border-white">
              <img
                src={collection.cover}
                alt={i18n
                  .getI18nText("page.gallery.preview", locale)
                  .replace("%%GALLERY%%", collection.title)}
                loading="lazy"
                className="block h-full w-auto object-cover"
              />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-retro text-[1.05rem] leading-[1.2] uppercase">
                {collection.title}
              </span>
              <span className="text-gray-light mt-2 text-[0.8rem] uppercase">
                {i18n
                  .getI18nText("page.gallery.photos", locale)
                  .replace("%%PHOTOS%%", collection.images.length.toString())}
              </span>
            </span>
          </Links.Link>
        ))}
      </div>
    </div>
  );
}
