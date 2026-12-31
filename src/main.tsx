import { hydrateRoot } from "react-dom/client";
import "./styles/fonts.css";
import "./styles/site.css";
import { App } from "./App";

const data = JSON.parse(document.getElementById("data")!.textContent!);
hydrateRoot(document.getElementById("root")!, <App {...data} />, { onRecoverableError: (e) => console.error(e) });
