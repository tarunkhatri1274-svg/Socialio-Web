// The server decides what counts. This only avoids repeat requests while scrolling.
const COOLDOWN = 60 * 1000;
const lastSent = new Map();

export function markViewOnce(postId) {
  if (!postId) return false;
  const key = String(postId);
  if (Date.now() - (lastSent.get(key) || 0) < COOLDOWN) return false;
  lastSent.set(key, Date.now());
  return true;
}