import { useEffect, useState } from "react";
import { story } from "../config/story";
export function ageAt(birthday: string, now: number) {
  const start = Date.parse(birthday + "T00:00:00-03:00");
  if (!Number.isFinite(start) || now < start) return null;
  // Civil date arithmetic uses São Paulo's calendar, independent of viewer timezone.
  const civil = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(now));
  const get = (key: string) =>
    Number(civil.find((part) => part.type === key)?.value);
  const [y, m, d] = birthday.split("-").map(Number);
  let years = get("year") - y;
  if (get("month") < m || (get("month") === m && get("day") < d)) years--;
  const anniversaryYear = y + years;
  let months = (get("year") - anniversaryYear) * 12 + get("month") - m;
  if (get("day") < d) months--;
  const anniversary = new Date(Date.UTC(anniversaryYear, m - 1 + months, d));
  const today = Date.UTC(get("year"), get("month") - 1, get("day"));
  const days = Math.floor((today - anniversary.getTime()) / 86400000);
  return [years, months, days, get("hour"), get("minute"), get("second")];
}
export function Age() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const values = ageAt(story.birthday, now);
  return (
    <section className="time-scene age-scene scene-pad">
      <div className="age-heading">
        <h2>
          Há quanto tempo o mundo tem a sorte de ter <em>você?</em>
        </h2>
        <p className="birth-date">10 de dezembro de 2009</p>
      </div>
      <div className="age-reading">
        <div
          className="time-values"
          aria-label={
            values
              ? values
                  .slice(0, 3)
                  .map((v, i) => v + " " + ["anos", "meses", "dias"][i])
                  .join(", ")
              : "Data de nascimento não configurada"
          }
        >
          {["anos", "meses", "dias"].map((label, i) => (
            <div key={label}>
              <span>{values ? String(values[i]).padStart(2, "0") : "—"}</span>
              <small>{label}</small>
            </div>
          ))}
        </div>
        <div className="age-clock" aria-label="Relógio de tempo de vida">
          {["horas", "minutos", "segundos"].map((label, i) => (
            <span key={label}>
              <b>{values ? String(values[i + 3]).padStart(2, "0") : "—"}</b>{" "}
              {label}
            </span>
          ))}
        </div>
      </div>
      <p className="age-footnote">
        E eu tenho a sorte de fazer parte de um pedacinho dessa história.
      </p>
    </section>
  );
}
