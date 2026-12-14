"use client";

import { useClock } from "./useClock";
import "./Greeting.css";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface GreetingProps {
  greeting: string;
  date: string;
  name: string;
  division: string;
}

export default function Greeting({ greeting, date, name, division }: GreetingProps) {
  const time = useClock();

  return (
    <section
      aria-labelledby="home-greeting"
      className="cu-home-greeting flex min-w-0 flex-col gap-0.5"
    >
      <p
        className={`cu-home-greeting-date ${style({
          font: "detail",
          color: "gray-700",
        })}`}
      >
        {date}
        {" | "}
        <span className="cu-home-greeting-time tabular-nums">{time}</span>
      </p>
      <h1
        id="home-greeting"
        className={`cu-home-greeting-title ${style({
          font: {
            default: "heading-xl",
            lg: "heading-3xl",
            "2xl": "heading-3xl",
          },
          color: "gray-900",
        })}`}
      >
        {greeting}
      </h1>
      <p
        className={`cu-home-greeting-identity ${style({
          font: "body",
          color: "gray-700",
        })}`}
      >
        <span className={`cu-home-greeting-name ${style({ fontWeight: "medium", color: "gray-900" })}`}>
          {name}
        </span>
        {" - "}
        {division}
      </p>
    </section>
  );
}
