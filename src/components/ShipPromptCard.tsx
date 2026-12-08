import { Link } from "@tanstack/react-router";
import { Lightbulb, PenLine } from "lucide-react";

export function ShipPromptCard({ signedIn }: { signedIn: boolean }) {
  function openComposer() {
    const composer = document.querySelector<HTMLTextAreaElement>('textarea[data-composer="true"]');
    if (!composer) return;
    composer.scrollIntoView({ behavior: "smooth", block: "center" });
    composer.focus({ preventScroll: true });
  }

  return (
    <aside aria-label="What to ship today" className="border-b border-border bg-secondary/20 px-4 py-5">
      <div className="flex items-start gap-3">
        <span className="rounded-lg bg-primary/10 p-2 text-primary">
          <Lightbulb className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-foreground">What to ship today</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Small progress counts. Try one of these:
          </p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>• A bug you fixed</li>
            <li>• Something you learned while building</li>
            <li>• A small feature you shipped, with the tool you used</li>
          </ul>
          {signedIn ? (
            <button
              type="button"
              onClick={openComposer}
              className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground hover:bg-secondary"
            >
              <PenLine className="h-3.5 w-3.5" /> Write your ship
            </button>
          ) : (
            <Link
              to="/auth"
              search={{ next: "/home" }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <PenLine className="h-3.5 w-3.5" /> Post your first ship
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
