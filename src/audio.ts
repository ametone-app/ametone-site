/** One sound at a time on the page: whoever starts tells the others. */
const stops = new Set<() => void>();
export function soundStarts(mine: () => void) { for (const s of stops) if (s !== mine) s(); }
export function onOtherSound(stop: () => void) { stops.add(stop); return () => { stops.delete(stop); }; }
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
