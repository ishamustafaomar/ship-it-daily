// A reaction a signed-out visitor chose; applied once after they sign in.
export const PENDING_REACTION_KEY = "shippedin:pending-reaction:v1";
const MAX_AGE_MS = 60 * 60 * 1000;
const EMOJIS = ["🔥", "🚀", "👏", "💡", "🎉"];

export type PendingReaction = { shipId: string; emoji: string; at: number };

export function savePendingReaction(shipId: string, emoji: string, store: Storage = localStorage) {
  store.setItem(PENDING_REACTION_KEY, JSON.stringify({ shipId, emoji, at: Date.now() }));
}

export function takePendingReaction(store: Storage = localStorage, now = Date.now()): PendingReaction | null {
  const raw = store.getItem(PENDING_REACTION_KEY);
  if (!raw) return null;
  store.removeItem(PENDING_REACTION_KEY);
  try {
    const p = JSON.parse(raw) as PendingReaction;
    if (typeof p.shipId !== "string" || !EMOJIS.includes(p.emoji) || now - p.at > MAX_AGE_MS) return null;
    return p;
  } catch {
    return null;
  }
}
