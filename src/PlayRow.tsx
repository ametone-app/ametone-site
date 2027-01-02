import { Button } from "my-you-eye";
import { Pause, Play } from "lucide-react";

/** The one play button of the page. */
export const PlayRound = ({ on, name, onClick, className = "" }: { on: boolean; name: string; onClick: () => void; className?: string }) => <Button variant="secondary" size="lg" className={`size-11 shrink-0 rounded-full! p-0 ${className}`} aria-label={on ? "Pause" : `Play ${name}`} onClick={onClick}>{on ? <Pause className="fill-current" /> : <Play className="fill-current" />}</Button>;

/** What plays, under it: the button, its name and a line; besideList: on a wide screen the list beside it has the line. */
export const PlayRow = ({ on, name, line, besideList, onClick, children }: { on: boolean; name: string; line: string; besideList?: boolean; onClick: () => void; children?: React.ReactNode }) => (
  <div className="mt-4 flex items-center gap-3"><PlayRound on={on} name={name} onClick={onClick} /><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{name}</p><p className={`text-xs text-muted sm:text-sm ${besideList ? "xl:hidden" : ""}`} aria-live="polite">{line}</p></div>{children}</div>);
