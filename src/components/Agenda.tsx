import { schedule } from "../lib/store.ts";
import type { PlantingEvent } from "../lib/store.ts";
import { MONTH_NAMES } from "../lib/dates.ts";

function groupByMonth(events: PlantingEvent[]): Map<string, PlantingEvent[]> {
  const groups = new Map<string, PlantingEvent[]>();
  for (const ev of events) {
    const key = `${ev.date.getFullYear()}-${ev.date.getMonth()}`;
    const list = groups.get(key);
    if (list) {
      list.push(ev);
    } else {
      groups.set(key, [ev]);
    }
  }
  return groups;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function actionLabel(action: PlantingEvent["action"]): string {
  switch (action) {
    case "start": return "Start indoors";
    case "sow": return "Direct sow";
    case "transplant": return "Transplant";
  }
}

export function Agenda() {
  const events = schedule.value;

  if (events.length === 0) {
    return (
      <div class="pc-agenda">
        <h2 class="pc-agenda-title">Agenda</h2>
        <p class="pc-agenda-empty">Set frost dates to see your planting schedule.</p>
      </div>
    );
  }

  const groups = groupByMonth(events);

  return (
    <div class="pc-agenda">
      <h2 class="pc-agenda-title">Agenda</h2>
      <div class="pc-agenda-list">
        {[...groups.entries()].map(([key, monthEvents]) => {
          const parts = key.split("-");
          const year = Number(parts[0]);
          const monthIdx = Number(parts[1]);
          return (
            <div key={key} class="pc-agenda-group">
              <h3 class="pc-agenda-month">{MONTH_NAMES[monthIdx]!} {year}</h3>
              {monthEvents.map((ev, i) => (
                <div key={i} class={`pc-agenda-item pc-agenda-item--${ev.action}`}>
                  <span class="pc-agenda-date">{formatDate(ev.date)}</span>
                  <span class="pc-agenda-plant">{ev.plant}</span>
                  <span class={`pc-agenda-action pc-agenda-action--${ev.action}`}>
                    {actionLabel(ev.action)}
                  </span>
                  <span class="pc-agenda-season">{ev.season}</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
