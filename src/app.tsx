import { Calendar } from "./components/Calendar.tsx";
import { Agenda } from "./components/Agenda.tsx";
import { ConfigBar } from "./components/ConfigBar.tsx";

export function App() {
  return (
    <div class="pc-widget">
      <header class="pc-header">
        <h1 class="pc-title">Plant Calendar</h1>
        <ConfigBar />
      </header>
      <div class="pc-body">
        <main class="pc-calendar-area">
          <Calendar />
        </main>
        <aside class="pc-sidebar">
          <Agenda />
        </aside>
      </div>
    </div>
  );
}
