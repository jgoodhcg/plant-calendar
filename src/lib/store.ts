import { signal, computed } from "@preact/signals";
import { plantingData } from "../data/plants.ts";
import type { PlantData } from "../data/plants.ts";

export type View = "calendar" | "agenda" | "settings";

// Frost dates (ISO date strings, e.g. "2026-04-15")
export const lastSpringFrost = signal<string>("");
export const firstFallFrost = signal<string>("");

// Selected plant names
export const selectedPlants = signal<string[]>(Object.keys(plantingData));

// Current view
export const currentView = signal<View>("calendar");

// Derived: planting schedule based on frost dates + selected plants
export const schedule = computed(() => {
  const spring = lastSpringFrost.value;
  const fall = firstFallFrost.value;

  if (!spring && !fall) return [];

  const springDate = spring ? new Date(spring) : null;
  const fallDate = fall ? new Date(fall) : null;

  return selectedPlants.value.map((name) => {
    const data = plantingData[name] as PlantData | undefined;
    if (!data) return null;
    return { name, data, springDate, fallDate };
  }).filter(Boolean);
});
