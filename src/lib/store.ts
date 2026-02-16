import { signal, computed } from "@preact/signals";
import { plantingData, plantNames } from "../data/plants.ts";
import type { PlantData } from "../data/plants.ts";
import { plantingDate } from "./dates.ts";

// Frost dates (ISO date strings, e.g. "2026-04-15")
export const lastSpringFrost = signal<string>("");
export const firstFallFrost = signal<string>("");

// Selected plant names
export const selectedPlants = signal<string[]>([...plantNames]);

export interface PlantingEvent {
  plant: string;
  action: "start" | "sow" | "transplant";
  season: "spring" | "fall";
  date: Date;
}

// Derived: planting schedule based on frost dates + selected plants
export const schedule = computed<PlantingEvent[]>(() => {
  const spring = lastSpringFrost.value;
  const fall = firstFallFrost.value;

  if (!spring && !fall) return [];

  const springDate = spring ? new Date(spring + "T00:00:00") : null;
  const fallDate = fall ? new Date(fall + "T00:00:00") : null;

  const events: PlantingEvent[] = [];

  for (const name of selectedPlants.value) {
    const data = plantingData[name] as PlantData | undefined;
    if (!data) continue;

    const actions = ["start", "sow", "transplant"] as const;
    const seasons = ["spring", "fall"] as const;

    for (const season of seasons) {
      const frostDate = season === "spring" ? springDate : fallDate;
      if (!frostDate) continue;

      for (const action of actions) {
        const offset = data[season][action];
        const date = plantingDate(frostDate, offset);
        if (date) {
          events.push({ plant: name, action, season, date });
        }
      }
    }
  }

  events.sort((a, b) => a.date.getTime() - b.date.getTime());
  return events;
});
