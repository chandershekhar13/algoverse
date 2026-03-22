export function range(lo, hi) {
  if (hi < lo) return [];
  return Array.from({ length: hi - lo + 1 }, (_, i) => i + lo);
}

export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}