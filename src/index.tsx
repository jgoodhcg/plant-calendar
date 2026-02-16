import { render } from "preact";
import { App } from "./app.tsx";

const target = document.getElementById("plant-calendar");
if (target) {
  render(<App />, target);
}
