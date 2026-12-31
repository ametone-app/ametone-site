import { renderToString } from "react-dom/server";
import { App } from "./App";
import type { Data } from "./types";

export const render = (data: Data) => renderToString(<App {...data} />);
