/** What scripts/read-guide.mjs makes of a page of the guide. */
export type Inline = string | { b: Inline[] } | { i: Inline[] } | { c: string } | { a: Inline[]; to: string };
export type Block =
  | { k: "p"; t: Inline[] }
  | { k: "h"; level: 2 | 3; id: string; t: string; was?: string }
  | { k: "rule" }
  | { k: "steps"; of: { t?: string; body: Block[] }[] }
  | { k: "terms"; ask: boolean; of: { t: Inline[]; body: Block[] }[] }
  | { k: "list"; of: Block[][] }
  | { k: "next"; of: { t: string; to: string; say: Inline[] }[] }
  | { k: "hint"; of: Block[] }
  | { k: "code"; lang: string; file?: string; marks?: number[]; t: string }
  | { k: "table"; head: Inline[][]; rows: Inline[][][] }
  | { k: "show"; name: string; with?: Block };
export type Doc = { id: string; title: string; group: string; lead: Inline[]; on: [string, string][]; blocks: Block[]; words: string };
export type Nav = { name: string; pages: [title: string, id: string][] }[];
export type Data = { page: "home" | "credits" | "missing" | "doc"; doc?: Doc; nav: Nav };
