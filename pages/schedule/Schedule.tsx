import { i18n } from "@/index";
import classes from "./Sideways.module.css";

function capitalizeFirstCharacter(str: string) {
  return str.charAt(0).toLocaleUpperCase() + str.slice(1);
}

const days = ["friday", "saturday"] as const;

const rawScheduleItems = i18n.getI18nText("common.tournaments.*");
const scheduleItems = days.map((d) => {
  return rawScheduleItems
    .filter((t) => t.day === d)
    .sort((a, b) => {
      return a.startTime < b.startTime ? -1 : a.startTime > b.startTime ? 1 : 0;
    });
});

export default function Schedule() {
  return (
    <div className="mx-auto my-0 flex max-w-275 grow basis-0 max-[995px]:max-w-7/10 max-[995px]:flex-col max-[770px]:max-w-95/100">
      {days.map((day) => (
        <ScheduleDay day={day} key={day} />
      ))}
    </div>
  );
}

function ScheduleDay({ day }: { day: (typeof days)[number] }) {
  return (
    <div id={day} className="flex w-full flex-row max-[505px]:flex-col">
      <div>
        <h3
          className={`${classes.sideways} mt-0 max-[505px]:mt-5 max-[505px]:mb-2.5 max-[505px]:text-left`}
        >
          {capitalizeFirstCharacter(day)}
        </h3>
      </div>
      <div className="flex flex-col text-left">
        {day === "friday" && (
          <ScheduleDayItem
            item={{
              title: "Check-in",
              start: "16.00",
            }}
          />
        )}
        {scheduleItems[days.indexOf(day)].map((item, index) => (
          <ScheduleDayItem
            item={{ ...item, start: item.startTime }}
            key={index}
          />
        ))}
      </div>
    </div>
  );
}

function ScheduleDayItem({
  item,
}: {
  item: { start: string; title: string; location?: string };
}) {
  return (
    <div>
      <span className="font-anton mr-5 text-2xl leading-7.5 uppercase max-[1200px]:text-[1rem] max-[1200px]:leading-5 max-[405px]:leading-[initial]">
        {item.start}
      </span>
      <span className="font-anton text-2xl leading-7.5 uppercase max-[1200px]:text-[1rem] max-[1200px]:leading-5 max-[405px]:leading-[initial]">
        {item.title}
      </span>
      {item.location && <small className="ml-2.5">{item.location}</small>}
    </div>
  );
}
