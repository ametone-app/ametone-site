import type { ReactNode } from "react";

/** A phone around a picture or film of 390 x 844: a thin case with a lit edge. Every phone on the site is this one; its
 *  corners follow its width, and the pictures are taken with room for the status bar, so nothing of the app is cut. */
export function Phone({ className = "", stack, children }: { className?: string; stack?: boolean; children: ReactNode }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-case"><div className={`phone-screen ${stack ? "stack grid" : ""}`}>{children}</div><span aria-hidden className="phone-eye" /></div>
    </div>
  );
}
