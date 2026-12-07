import { useCustomPageContext } from "@/index";
import classes from "./Sideways.module.css";

function useInfo() {
  const { $t } = useCustomPageContext();
  const days = $t("common.tournamentDays");

  const rawScheduleItems = $t("common.tournaments.*");
  const scheduleItems = days.map((d) => {
    return rawScheduleItems
      .filter((t) => t.day === d)
      .sort((a, b) => {
        return a.startTime < b.startTime
          ? -1
          : a.startTime > b.startTime
            ? 1
            : 0;
      });
  });

  return { days, scheduleItems };
}

export default function Schedule() {
  const { days } = useInfo();
  return (
    <div className="m-0 flex w-full max-w-275 grow basis-0 justify-between max-[995px]:max-w-7/10 max-[995px]:flex-col max-[770px]:max-w-95/100">
      {days.map((day) => (
        <ScheduleDay day={day} key={day} />
      ))}
    </div>
  );
}

function ScheduleDay({ day }: { day: string }) {
  const { days, scheduleItems } = useInfo();
  return (
    <div id={day} className="flex w-full flex-row max-[505px]:flex-col">
      <div className="mx-8 mt-0 max-[505px]:mt-5 max-[505px]:mb-2.5">
        <h3 className={`${classes.sideways} m-0 max-[505px]:text-left`}>
          {day}
        </h3>
      </div>
      <div className="flex flex-col text-left">
        {days.indexOf(day) === 0 && (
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
