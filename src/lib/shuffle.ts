/** Returns the indices 0..n-1 in random order. */
export function shuffledIndices(n: number, random: () => number = Math.random): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** Like shuffledIndices, but never returns the original order (for "put in order" steps). */
export function scrambledIndices(n: number, random: () => number = Math.random): number[] {
  if (n < 2) return shuffledIndices(n, random);
  for (let tries = 0; tries < 20; tries++) {
    const order = shuffledIndices(n, random);
    if (order.some((v, i) => v !== i)) return order;
  }
  return Array.from({ length: n }, (_, i) => n - 1 - i);
}
