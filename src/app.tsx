import { currentView } from "./lib/store.ts";
import { Calendar } from "./components/Calendar.tsx";
import { Agenda } from "./components/Agenda.tsx";
import { Settings } from "./components/Settings.tsx";
import type { View } from "./lib/store.ts";

function ViewTab({ view, label }: { view: View; label: string }) {
  const active = currentView.value === view;
  return (
    <button
      class={`pc-tab${active ? " pc-tab--active" : ""}`}
      onClick={() => (currentView.value = view)}
    >
      {label}
    </button>
  );
}

export function App() {
  return (
    <div class="pc-widget">
      <header class="pc-header">
        <h1 class="pc-title">Plant Calendar</h1>
        <nav class="pc-tabs">
          <ViewTab view="calendar" label="Calendar" />
          <ViewTab view="agenda" label="Agenda" />
          <ViewTab view="settings" label="Settings" />
        </nav>
      </header>
      <main class="pc-main">
        {currentView.value === "calendar" && <Calendar />}
        {currentView.value === "agenda" && <Agenda />}
        {currentView.value === "settings" && <Settings />}
      </main>
    </div>
  );
}
