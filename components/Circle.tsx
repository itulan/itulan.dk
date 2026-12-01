import classes from "./Circle.module.css";

export function Circle({
  radius = "200px",
  fontSize = "2rem",
  children,
}: React.PropsWithChildren<{
  radius?: string;
  fontSize?: string;
}>) {
  return (
    <div className="z-9 flex flex-row">
      <div
        className={`${classes["circle-outline"]} block rounded-full border-4 border-solid border-white p-6 max-[600px]:transform-[scale(0.7)]`}
      >
        <div
          style={{
            width: radius,
            height: radius,
          }}
          className="bg-secondary flex flex-col justify-center rounded-full transition-all duration-200 hover:scale-127"
        >
          <span
            style={{ fontSize }}
            className="font-anton text-shadow-brand mx-auto my-0 block w-7/10 text-center leading-[120%] tracking-[2px] uppercase italic no-underline transition-all duration-200"
          >
            {children}
          </span>
        </div>
      </div>
    </div>
  );
}
