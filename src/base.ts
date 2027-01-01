export const BASE = import.meta.env.BASE_URL, REPO = "https://github.com/ametone-app/Ametone";
export const WRAP = "mx-auto w-full max-w-[76rem] px-5 md:px-8";
/** The address of a picture, film or sound. */
export const file = (name: string) => `${BASE}i/${name}`;
/** A film's first picture also behind it: Firefox drops the poster a moment before the film's first frame. */
export const behind = (name: string) => ({ background: `url(${file(`${name}.webp`)}) center / cover` });
/** The address of a page of the docs, with a section when given. */
export const doc = (id: string, section = "") => `${BASE}docs/${id}/${section && `#${section}`}`;
export const go = (to: string) => () => { location.href = to; };
