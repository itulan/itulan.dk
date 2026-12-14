import { Links, useCustomPageContext } from "@/index";
import { useState } from "react";
import { getGalleryCollection } from "../galleryImages";

const onSelfClick = (
  callback: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void,
) => {
  return ((e) => {
    if (e.target === e.currentTarget) {
      callback(e);
    }
  }) as React.MouseEventHandler<HTMLDivElement>;
};

export default function Page() {
  const { routeParams, $t } = useCustomPageContext();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null,
  );

  const collection = getGalleryCollection(routeParams.slug);
  const selectedImage =
    !collection || selectedImageIndex === null
      ? null
      : collection.images[selectedImageIndex];

  return (
    <div className="mx-auto my-37.5 max-w-250 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <Links.Link className="mb-8 inline-block text-[0.8rem]" href="/gallery">
        {$t("page.gallery.collection.back")}
      </Links.Link>

      {collection != null ? (
        <div>
          <h1 className="mb-8" data-aos="fade-up">
            {collection.title}
          </h1>
          <p
            className="mb-12 tracking-[initial]"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {$t("page.gallery.photos").replace(
              "%%PHOTOS%%",
              collection.images.length.toString(),
            )}
          </p>

          <div className="mb-20 grid grid-cols-3 gap-6 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
            {collection.images.map((image, index) => (
              <figure
                key={image.title}
                className="hover:border-secondary hover:shadow-hard hover:shadow-secondary focus:border-secondary focus:shadow-hard focus:shadow-secondary m-0 cursor-pointer overflow-hidden border-2 border-solid border-white bg-black transition-[translate,border-color,box-shadow] duration-200 hover:-translate-1 focus:-translate-1"
                data-aos="fade-up"
                onClick={() => setSelectedImageIndex(index)}
              >
                <img
                  srcSet={image.srcSet}
                  alt={$t("page.gallery.collection.photoAlt").replace(
                    "%%TITLE%%",
                    image.title,
                  )}
                  fetchPriority="high"
                  loading="eager"
                  className="block aspect-4/3 w-full object-cover"
                />
                <figcaption className="font-retro p-3 text-[0.8rem] text-white uppercase">
                  {image.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h1 className="mb-8" data-aos="fade-up">
            {$t("page.gallery.collection.notFound.title")}
          </h1>
          <h2
            className="my-4 text-[2rem] tracking-[4px]"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {$t("page.gallery.collection.notFound.text")}
          </h2>
        </div>
      )}

      {selectedImage && (
        <div
          className="fixed top-0 right-0 bottom-0 left-0 z-1000 flex items-center justify-center bg-[rgba(0,0,0,0.9)] px-22.5 py-10 max-[600px]:px-4 max-[600px]:pt-20 max-[600px]:pb-8"
          role="dialog"
          aria-modal="true"
          onClick={onSelfClick(() => setSelectedImageIndex(null))}
        >
          <button
            className="font-retro hover:bg-secondary absolute top-6 right-6 cursor-pointer border-2 border-solid border-white bg-black px-3.5 py-2.5 text-[0.8rem] text-white uppercase transition-[background-color,color,transform] duration-200 hover:transform-[scale(1.08)] hover:text-white"
            type="button"
            onClick={() => setSelectedImageIndex(null)}
          >
            {$t("common.buttons.close")}
          </button>
          <button
            className="font-retro hover:bg-secondary absolute top-1/2 left-6 h-13.5 w-13.5 translate-y-[-50%] cursor-pointer border-2 border-solid border-white bg-black text-[2rem] leading-none text-white uppercase transition-[background-color,color,transform] duration-200 hover:transform-[scale(1.08)] hover:text-white max-[600px]:top-auto max-[600px]:bottom-6"
            type="button"
            onClick={() =>
              setSelectedImageIndex(
                (prev) =>
                  (prev! - 1 + collection!.images.length) %
                  collection!.images.length,
              )
            }
          >
            &lt;
          </button>
          <figure className="m-0 max-h-full max-w-full">
            <img
              srcSet={selectedImage.srcSet}
              alt={$t("page.gallery.collection.photoAlt").replace(
                "%%TITLE%%",
                selectedImage.title,
              )}
              className="mx-auto my-0 block max-h-[75vh] max-w-full border-3 border-solid border-white object-contain"
            />
            <figcaption className="font-retro mt-4 text-center text-white uppercase">
              {selectedImage.title}
            </figcaption>
          </figure>
          <button
            className="font-retro hover:bg-secondary absolute top-1/2 right-6 h-13.5 w-13.5 translate-y-[-50%] cursor-pointer border-2 border-solid border-white bg-black text-[2rem] leading-none text-white uppercase transition-[background-color,color,transform] duration-200 hover:transform-[scale(1.08)] hover:text-white max-[600px]:top-auto max-[600px]:bottom-6"
            type="button"
            onClick={() =>
              setSelectedImageIndex(
                (prev) => (prev! + 1) % collection!.images.length,
              )
            }
          >
            &gt;
          </button>
        </div>
      )}
    </div>
  );
}
