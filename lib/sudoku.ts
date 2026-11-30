// lib/sudoku.ts — puzzle generator with a guaranteed unique solution.
// Grids are flat arrays of 81 numbers; 0 means empty.

export type Difficulty = "easy" | "medium" | "hard";

const HOLES: Record<Difficulty, number> = { easy: 38, medium: 47, hard: 54 };

export const rowOf = (i: number) => Math.floor(i / 9);
export const colOf = (i: number) => i % 9;
export const boxOf = (i: number) => Math.floor(rowOf(i) / 3) * 3 + Math.floor(colOf(i) / 3);

/** Indices of the 20 cells that share a row, column or box with `i`. */
export const PEERS: number[][] = Array.from({ length: 81 }, (_, i) => {
  const out: number[] = [];
  for (let j = 0; j < 81; j++) {
    if (j !== i && (rowOf(j) === rowOf(i) || colOf(j) === colOf(i) || boxOf(j) === boxOf(i))) out.push(j);
  }
  return out;
});

function shuffle<T>(a: T[]): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function candidates(grid: number[], i: number): number[] {
  const used = new Set<number>();
  for (const p of PEERS[i]) if (grid[p]) used.add(grid[p]);
  const out: number[] = [];
  for (let n = 1; n <= 9; n++) if (!used.has(n)) out.push(n);
  return out;
}

/** Fill `grid` in place with a random valid solution. */
function fill(grid: number[]): boolean {
  // pick the empty cell with the fewest candidates (MRV) — keeps it fast
  let best = -1;
  let bestCands: number[] = [];
  for (let i = 0; i < 81; i++) {
    if (grid[i]) continue;
    const c = candidates(grid, i);
    if (c.length === 0) return false;
    if (best === -1 || c.length < bestCands.length) {
      best = i;
      bestCands = c;
      if (c.length === 1) break;
    }
  }
  if (best === -1) return true;
  for (const n of shuffle(bestCands)) {
    grid[best] = n;
    if (fill(grid)) return true;
  }
  grid[best] = 0;
  return false;
}

/** Count solutions, stopping once `limit` is reached. */
function countSolutions(grid: number[], limit = 2): number {
  let best = -1;
  let bestCands: number[] = [];
  for (let i = 0; i < 81; i++) {
    if (grid[i]) continue;
    const c = candidates(grid, i);
    if (c.length === 0) return 0;
    if (best === -1 || c.length < bestCands.length) {
      best = i;
      bestCands = c;
      if (c.length === 1) break;
    }
  }
  if (best === -1) return 1;
  let total = 0;
  for (const n of bestCands) {
    grid[best] = n;
    total += countSolutions(grid, limit - total);
    if (total >= limit) break;
  }
  grid[best] = 0;
  return total;
}

export function generate(difficulty: Difficulty): { puzzle: number[]; solution: number[] } {
  const solution = new Array(81).fill(0);
  fill(solution);
  const puzzle = [...solution];
  let holes = 0;
  for (const i of shuffle([...Array(81).keys()])) {
    if (holes >= HOLES[difficulty]) break;
    const keep = puzzle[i];
    puzzle[i] = 0;
    if (countSolutions([...puzzle]) !== 1) puzzle[i] = keep;
    else holes++;
  }
  return { puzzle, solution };
}

/** True if the value at `i` clashes with a peer. */
export function conflicts(grid: number[], i: number): boolean {
  const v = grid[i];
  return v !== 0 && PEERS[i].some((p) => grid[p] === v);
}
