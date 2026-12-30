"use client";

import { useEffect, useState } from "react";

const dateFormat = new Intl.DateTimeFormat("es-VE", {
  timeZone: "America/Caracas",
  dateStyle: "full",
});

const timeFormat = new Intl.DateTimeFormat("es-VE", {
  timeZone: "America/Caracas",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export default function VenezuelaClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const current = new Date();
      setNow(current);
      timer = setTimeout(tick, 60_000 - (current.getTime() % 60_000));
    }
    function refresh() {
      clearTimeout(timer);
      tick();
    }

    tick();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return (
    <aside className="venezuela-clock" aria-label="Hora de Venezuela">
      {now ? (
        <time dateTime={now.toISOString()}>
          <b>{timeFormat.format(now)}</b>
          <span><strong>Hora de Venezuela</strong><small>{dateFormat.format(now)}</small></span>
        </time>
      ) : <strong>Hora de Venezuela</strong>}
    </aside>
  );
}
