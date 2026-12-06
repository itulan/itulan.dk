import { Circle, config, i18n, Links, useCustomPageContext } from "@/index";

import Floor2 from "@assets/img/tickets/floors/2_floor.png?w=200;400;600;800&format=webp&as=srcset&imagetools";
import Floor3 from "@assets/img/tickets/floors/3_floor.png?w=200;400;600;800&format=webp&as=srcset&imagetools";
import Floor4 from "@assets/img/tickets/floors/4_floor.png?w=200;400;600;800&format=webp&as=srcset&imagetools";

const floors = [
  {
    alt: "ITU 4th floor",
    id: "floor-4",
    srcSet: Floor4,
  },
  {
    alt: "ITU 3rd floor",
    id: "floor-3",
    srcSet: Floor3,
  },
  {
    alt: "ITU 2nd floor",
    id: "floor-2",
    srcSet: Floor2,
  },
];

export default function Page() {
  const { locale } = useCustomPageContext();
  return (
    <div className="mx-auto my-37.5 max-w-200 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <h1 className="mx-auto my-0 block pb-6.25" data-aos="fade-up">
        {i18n.getI18nText("page.tickets.title", locale)}
      </h1>
      {config.tickets_published && <PublishedTickets locale={locale} />}
      <small className="mb-8 block">
        <i>
          <strong>{i18n.getI18nText("page.tickets.sleeping", locale)}</strong>
        </i>
      </small>
      <div
        id="step-one"
        className="mb-16 max-[600px]:mb-2"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <span className="mb-4">
          <h3 className='inline tracking-[2px] after:content-["_"] max-[600px]:tracking-[1px]'>
            {i18n.getI18nText("page.tickets.steps.findSeat.title", locale)}
          </h3>
        </span>
        <p className="mt-4">
          {i18n.getI18nText("page.tickets.steps.findSeat.text", locale)}
        </p>
        <div className="floor-wrapper">
          {floors.map((floor, index) => (
            <FloorImage key={index} floor={floor} i={index + 1} />
          ))}
        </div>
      </div>
      <div className="flex-wrapper relative flex justify-evenly max-[600px]:flex-col">
        <div id="step-two" className="basis-1/1 max-[600px]:mb-2">
          <span className="mb-4">
            <h3 className='inline tracking-[2px] after:content-["_"] max-[600px]:tracking-[1px]'>
              {i18n.getI18nText("page.tickets.steps.buyTicket.title", locale)}
            </h3>
          </span>
          <p className="mt-4">
            <Links.BoxedLink id="inline-link" url="$t('common.ticketUrl')">
              {i18n.getI18nText("page.tickets.steps.buyTicket.text", locale)}
            </Links.BoxedLink>
          </p>
        </div>
        <div id="step-three" className="basis-1/1 max-[600px]:mb-2">
          <span className="mb-4">
            <h3 className='inline tracking-[2px] after:content-["_"] max-[600px]:tracking-[1px]'>
              {i18n.getI18nText("page.tickets.steps.checkIn.title", locale)}
            </h3>
          </span>
          <p className="mt-4">
            {i18n.getI18nText("page.tickets.steps.checkIn.text", locale)}
          </p>
        </div>
      </div>
    </div>
  );
}

function PublishedTickets({ locale }: { locale: i18n.Locale }) {
  return (
    <Links.BoxedLink
      className="absolute top-1/10 right-5/100 transform-[scale(0.8)] text-inherit hover:text-inherit hover:no-underline max-[992px]:relative max-[992px]:top-[initial] max-[992px]:right-[initial] max-[992px]:mb-8 max-[992px]:inline-block max-[600px]:mb-0"
      newTab
      url={config.links.ticketUrl}
    >
      <Circle
        data-aos="fade-left"
        data-aos-delay="400"
        data-aos-duration="1250"
        radius="180px"
        font-size="2rem"
      >
        {i18n.getI18nText("page.tickets.title", locale)}
      </Circle>
    </Links.BoxedLink>
  );
}

function FloorImage({
  floor,
  i,
}: {
  floor: (typeof floors)[number];
  i: number;
}) {
  return (
    <img
      width="100%"
      id={floor.id}
      srcSet={floor.srcSet}
      data-aos="fade-up"
      data-aos-delay={i * 100}
      data-aos-anchor="#step-one"
      alt={floor.alt}
      className="not-first:mt-[-20%]"
      loading="lazy"
    />
  );
}
