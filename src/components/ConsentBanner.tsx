import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { saveChoice, savedChoice, startTracking, trackingConfigured, type Choice } from "@/lib/analytics";

export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!trackingConfigured()) return;
    const choice = savedChoice();
    if (choice === "yes") startTracking();
    setOpen(choice === null);
  }, []);
  if (!open) return null;

  function choose(choice: Choice) {
    saveChoice(choice);
    if (choice === "yes") startTracking();
    setOpen(false);
  }
  return (
    <section aria-label="Cookie choice" className="fixed inset-x-0 bottom-0 z-40 border-t bg-card p-4 text-card-foreground soft-shadow">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>May we use Google and Meta (Facebook) cookies to see how people use this site and to measure our ads? The site works the same if you say no. <a href="/privacy/" className="underline underline-offset-2">Privacy notice</a></p>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" className="flex-1" onClick={() => choose("no")}>No thanks</Button>
          <Button className="flex-1" onClick={() => choose("yes")}>Yes, that's fine</Button>
        </div>
      </div>
    </section>
  );
}
