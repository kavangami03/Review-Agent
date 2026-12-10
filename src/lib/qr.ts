/**
 * Deterministic, decorative QR-style matrices (not scannable): three finder patterns in the corners plus
 * seeded "data" modules. Used by the QR glyphs in the mockups and by the intro loader.
 */
export const QR_SIZE = 25;

/** True for cells covered by a finder pattern (7 × 7) or its 1-module quiet ring. */
export function inFinder(r: number, c: number, n = QR_SIZE) {
  const zone = (y: number, x: number) => y < 8 && x < 8;
  return zone(r, c) || zone(r, n - 1 - c) || zone(n - 1 - r, c);
}

export function qrMatrix(seed: number, n = QR_SIZE) {
  const m: boolean[][] = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) if (!inFinder(r, c, n)) m[r][c] = rnd() > 0.52;
  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++)
      for (let c = 0; c < 7; c++)
        m[r0 + r][c0 + c] =
          r === 0 || r === 6 || c === 0 || c === 6 || (r > 1 && r < 5 && c > 1 && c < 5);
  };
  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);
  return m;
}
