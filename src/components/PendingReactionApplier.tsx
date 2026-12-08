import { useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { toggleReaction } from "@/lib/api.functions";
import { takePendingReaction } from "@/lib/pending-reaction";
import { useSession } from "@/hooks/use-session";

export function PendingReactionApplier() {
  const { session } = useSession();
  const react = useServerFn(toggleReaction);
  const qc = useQueryClient();
  useEffect(() => {
    if (!session) return;
    const p = takePendingReaction();
    if (!p) return;
    react({ data: { shipId: p.shipId, emoji: p.emoji as any, active: true } })
      .then(() => {
        toast.success(`Reacted ${p.emoji}`);
        qc.invalidateQueries({ queryKey: ["feed"] });
        qc.invalidateQueries({ queryKey: ["ship", p.shipId] });
      })
      .catch(() => {});
  }, [session, react, qc]);
  return null;
}
