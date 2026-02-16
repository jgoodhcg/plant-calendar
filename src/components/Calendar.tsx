import { schedule } from "../lib/store.ts";
import type { PlantingEvent } from "../lib/store.ts";
import { daysInMonth, firstDayOfMonth, dateKey, MONTH_NAMES } from "../lib/dates.ts";

const DAY_HEADERS = ["S", "M", "T", "W", "T", "F", "S"];

function buildEventMap(events: PlantingEvent[]): Map<string, PlantingEvent[]> {
  const map = new Map<string, PlantingEvent[]>();
  for (const ev of events) {
    const key = dateKey(ev.date);
    const list = map.get(key);
    if (list) {
      list.push(ev);
    } else {
      map.set(key, [ev]);
    }
  }
  return map;
}

function actionColor(action: PlantingEvent["action"]): string {
  switch (action) {
    case "start": return "pc-dot--start";
    case "sow": return "pc-dot--sow";
    case "transplant": return "pc-dot--transplant";
  }
}

function MiniMonth({ year, month, eventMap }: {
  year: number;
  month: number;
  eventMap: Map<string, PlantingEvent[]>;
}) {
  const days = daysInMonth(year, month);
  const startDay = firstDayOfMonth(year, month);

  const cells: (number | null)[] = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);

  return (
    <div class="pc-month">
      <div class="pc-month-name">{MONTH_NAMES[month]}</div>
      <div class="pc-month-grid">
        {DAY_HEADERS.map((d, i) => (
          <div key={i} class="pc-day-header">{d}</div>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <div key={`e${i}`} class="pc-day pc-day--empty" />;

          const key = dateKey(new Date(year, month, day));
          const dayEvents = eventMap.get(key);
          const uniqueActions = dayEvents
            ? [...new Set(dayEvents.map((e) => e.action))]
            : [];

          return (
            <div
              key={day}
              class={`pc-day${uniqueActions.length > 0 ? " pc-day--has-events" : ""}`}
              title={
                dayEvents
                  ? dayEvents.map((e) => `${e.plant}: ${e.action} (${e.season})`).join("\n")
                  : undefined
              }
            >
              <span class="pc-day-num">{day}</span>
              {uniqueActions.length > 0 && (
                <div class="pc-dots">
                  {uniqueActions.map((a) => (
                    <span key={a} class={`pc-dot ${actionColor(a)}`} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Calendar() {
  const events = schedule.value;
  const eventMap = buildEventMap(events);

  // Determine display year from frost dates or fallback to current year
  const year = events.length > 0 ? events[0]!.date.getFullYear() : new Date().getFullYear();

  return (
    <div class="pc-calendar">
      <div class="pc-calendar-legend">
        <span class="pc-legend-item"><span class="pc-dot pc-dot--start" /> Start indoors</span>
        <span class="pc-legend-item"><span class="pc-dot pc-dot--sow" /> Direct sow</span>
        <span class="pc-legend-item"><span class="pc-dot pc-dot--transplant" /> Transplant</span>
      </div>
      <div class="pc-calendar-grid">
        {Array.from({ length: 12 }, (_, m) => (
          <MiniMonth key={m} year={year} month={m} eventMap={eventMap} />
        ))}
      </div>
    </div>
  );
}
