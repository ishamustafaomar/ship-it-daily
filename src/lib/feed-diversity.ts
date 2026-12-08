export const FEED_MAX_PER_AUTHOR = 2;
export const FEED_FIRST_SCREEN_SIZE = 6;

type FeedAuthorItem = { author_id: string };

/**
 * Keep one active builder from filling the whole first feed view. Deferred
 * posts stay loaded and can be revealed without another network request.
 */
export function capFirstFeedByAuthor<T extends FeedAuthorItem>(
  items: readonly T[],
  maxPerAuthor = FEED_MAX_PER_AUTHOR,
  maxVisible = FEED_FIRST_SCREEN_SIZE,
): { visible: T[]; hiddenCount: number } {
  const visible: T[] = [];
  const counts = new Map<string, number>();

  for (const item of items) {
    if (visible.length >= maxVisible) break;
    const count = counts.get(item.author_id) ?? 0;
    if (count >= maxPerAuthor) continue;
    counts.set(item.author_id, count + 1);
    visible.push(item);
  }

  return { visible, hiddenCount: items.length - visible.length };
}
