// Planting data — frost-date-relative offsets in days.
// Negative = before frost date, positive = after frost date.
// null = not applicable for that action/season.
// Source: https://www.ufseeds.com/crop-calculators.html

export interface SeasonOffsets {
  start: number | null;
  sow: number | null;
  transplant: number | null;
}

export interface PlantData {
  spring: SeasonOffsets;
  fall: SeasonOffsets;
}

export const plantingData: Record<string, PlantData> = {
  artichoke: {
    spring: { start: -56, sow: 0, transplant: 0 },
    fall: { start: null, sow: null, transplant: null },
  },
  beans: {
    spring: { start: -56, sow: 0, transplant: null },
    fall: { start: null, sow: null, transplant: null },
  },
  beets: {
    spring: { start: -56, sow: -14, transplant: -14 },
    fall: { start: null, sow: -70, transplant: null },
  },
  broccoli: {
    spring: { start: -56, sow: -14, transplant: -14 },
    fall: { start: -110, sow: null, transplant: -80 },
  },
  "brussel sprouts": {
    spring: { start: -56, sow: -14, transplant: -14 },
    fall: { start: -150, sow: null, transplant: -120 },
  },
  cabbage: {
    spring: { start: -70, sow: -28, transplant: -28 },
    fall: { start: -118, sow: null, transplant: -90 },
  },
  carrots: {
    spring: { start: null, sow: -21, transplant: null },
    fall: { start: null, sow: -96, transplant: null },
  },
  cauliflower: {
    spring: { start: -56, sow: -14, transplant: -14 },
    fall: { start: -110, sow: null, transplant: -80 },
  },
  celery: {
    spring: { start: -77, sow: 7, transplant: 7 },
    fall: { start: -140, sow: null, transplant: -112 },
  },
  chard: {
    spring: { start: -56, sow: -14, transplant: -14 },
    fall: { start: null, sow: -65, transplant: null },
  },
  collards: {
    spring: { start: -63, sow: -28, transplant: -28 },
    fall: { start: -117, sow: null, transplant: -87 },
  },
  corn: {
    spring: { start: null, sow: 7, transplant: null },
    fall: { start: null, sow: null, transplant: null },
  },
  cucumbers: {
    spring: { start: null, sow: 0, transplant: null },
    fall: { start: null, sow: null, transplant: null },
  },
  eggplant: {
    spring: { start: -42, sow: 14, transplant: 14 },
    fall: { start: null, sow: null, transplant: null },
  },
  gourds: {
    spring: { start: null, sow: 14, transplant: null },
    fall: { start: null, sow: null, transplant: null },
  },
  kale: {
    spring: { start: -70, sow: -28, transplant: -28 },
    fall: { start: null, sow: -85, transplant: null },
  },
  kohlrabi: {
    spring: { start: -70, sow: -28, transplant: -28 },
    fall: { start: null, sow: -60, transplant: null },
  },
  leek: {
    spring: { start: -84, sow: -14, transplant: -14 },
    fall: { start: -145, sow: null, transplant: -110 },
  },
  lettuce: {
    spring: { start: -82, sow: -28, transplant: -28 },
    fall: { start: null, sow: -70, transplant: null },
  },
  melons: {
    spring: { start: null, sow: 14, transplant: null },
    fall: { start: null, sow: null, transplant: null },
  },
  okra: {
    spring: { start: -42, sow: 14, transplant: 14 },
    fall: { start: null, sow: null, transplant: null },
  },
  onions: {
    spring: { start: -98, sow: -28, transplant: -28 },
    fall: { start: null, sow: -80, transplant: null },
  },
  peas: {
    spring: { start: null, sow: -56, transplant: null },
    fall: { start: null, sow: -103, transplant: null },
  },
  peppers: {
    spring: { start: -56, sow: 7, transplant: 7 },
    fall: { start: null, sow: null, transplant: null },
  },
  pumpkins: {
    spring: { start: null, sow: 14, transplant: null },
    fall: { start: null, sow: null, transplant: null },
  },
  radish: {
    spring: { start: null, sow: -35, transplant: null },
    fall: { start: null, sow: -40, transplant: null },
  },
  spinach: {
    spring: { start: -77, sow: -42, transplant: -42 },
    fall: { start: null, sow: -57, transplant: null },
  },
  squash: {
    spring: { start: -14, sow: 14, transplant: 14 },
    fall: { start: null, sow: null, transplant: null },
  },
  tomatoes: {
    spring: { start: -49, sow: 7, transplant: 7 },
    fall: { start: null, sow: null, transplant: null },
  },
  turnips: {
    spring: { start: null, sow: -35, transplant: null },
    fall: { start: null, sow: -60, transplant: null },
  },
  watermelons: {
    spring: { start: -14, sow: 14, transplant: null },
    fall: { start: null, sow: null, transplant: null },
  },
  fennel: {
    spring: { start: null, sow: null, transplant: null },
    fall: { start: null, sow: -107, transplant: null },
  },
  greens: {
    spring: { start: null, sow: null, transplant: null },
    fall: { start: null, sow: -68, transplant: null },
  },
};

export const plantNames = Object.keys(plantingData).sort();
