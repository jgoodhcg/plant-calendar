import { lastSpringFrost, firstFallFrost, selectedPlants } from "../lib/store.ts";
import { plantNames } from "../data/plants.ts";
import { signal } from "@preact/signals";

const pickerOpen = signal(false);

function togglePlant(name: string) {
  const current = selectedPlants.value;
  if (current.includes(name)) {
    selectedPlants.value = current.filter((p) => p !== name);
  } else {
    selectedPlants.value = [...current, name];
  }
}

function selectAll() {
  selectedPlants.value = [...plantNames];
}

function selectNone() {
  selectedPlants.value = [];
}

export function ConfigBar() {
  const count = selectedPlants.value.length;
  const total = plantNames.length;

  return (
    <div class="pc-config">
      <div class="pc-config-dates">
        <label class="pc-config-label">
          Last spring frost
          <input
            type="date"
            class="pc-config-input"
            value={lastSpringFrost.value}
            onInput={(e) => {
              lastSpringFrost.value = (e.target as HTMLInputElement).value;
            }}
          />
        </label>
        <label class="pc-config-label">
          First fall frost
          <input
            type="date"
            class="pc-config-input"
            value={firstFallFrost.value}
            onInput={(e) => {
              firstFallFrost.value = (e.target as HTMLInputElement).value;
            }}
          />
        </label>
      </div>
      <div class="pc-config-plants">
        <button
          type="button"
          class="pc-config-picker-btn"
          onClick={() => (pickerOpen.value = !pickerOpen.value)}
        >
          Plants ({count}/{total})
          <span class="pc-config-chevron">{pickerOpen.value ? "\u25B2" : "\u25BC"}</span>
        </button>
        {pickerOpen.value && (
          <div class="pc-config-dropdown">
            <div class="pc-config-dropdown-actions">
              <button type="button" onClick={selectAll}>All</button>
              <button type="button" onClick={selectNone}>None</button>
            </div>
            <div class="pc-config-dropdown-list">
              {plantNames.map((name) => (
                <label key={name} class="pc-config-plant-option">
                  <input
                    type="checkbox"
                    checked={selectedPlants.value.includes(name)}
                    onChange={() => togglePlant(name)}
                  />
                  {name}
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
