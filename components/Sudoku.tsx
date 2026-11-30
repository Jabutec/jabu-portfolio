"use client";

import { KeyboardEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { boxOf, colOf, conflicts, generate, rowOf, type Difficulty } from "@/lib/sudoku";

type Snapshot = { values: number[]; notes: number[] };

const LEVELS: Difficulty[] = ["easy", "medium", "hard"];
const BEST_KEY = "jm-sudoku-best";

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function readBest(): Partial<Record<Difficulty, number>> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function Sudoku() {
  const [level, setLevel] = useState<Difficulty>("easy");
  const [puzzle, setPuzzle] = useState<number[] | null>(null);
  const [solution, setSolution] = useState<number[]>([]);
  const [values, setValues] = useState<number[]>([]);
  const [notes, setNotes] = useState<number[]>([]); // bitmask per cell: bit n = note n
  const [selected, setSelected] = useState<number | null>(null);
  const [notesMode, setNotesMode] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [won, setWon] = useState(false);
  const [best, setBest] = useState<Partial<Record<Difficulty, number>>>({});
  const [history, setHistory] = useState<Snapshot[]>([]);
  const boardRef = useRef<HTMLDivElement>(null);

  const newGame = useCallback((lvl: Difficulty) => {
    const { puzzle, solution } = generate(lvl);
    setLevel(lvl);
    setPuzzle(puzzle);
    setSolution(solution);
    setValues([...puzzle]);
    setNotes(new Array(81).fill(0));
    setSelected(null);
    setMistakes(0);
    setSeconds(0);
    setWon(false);
    setHistory([]);
  }, []);

  // generate on the client only (random → would mismatch SSR); deferred a tick
  // so the first paint isn't blocked by the generator
  useEffect(() => {
    const id = window.setTimeout(() => {
      newGame("easy");
      setBest(readBest());
    }, 0);
    return () => window.clearTimeout(id);
  }, [newGame]);

  // timer — pauses when the tab is hidden or the game is won
  useEffect(() => {
    if (!puzzle || won) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [puzzle, won]);

  const pushHistory = () => {
    setHistory((h) => [...h.slice(-199), { values: [...values], notes: [...notes] }]);
  };

  const checkWin = (next: number[]) => {
    if (next.every((v, i) => v === solution[i])) {
      setWon(true);
      setSelected(null);
      setBest((prev) => {
        const cur = prev[level];
        if (cur !== undefined && cur <= seconds) return prev;
        const updated = { ...prev, [level]: seconds };
        try {
          localStorage.setItem(BEST_KEY, JSON.stringify(updated));
        } catch {}
        return updated;
      });
    }
  };

  const input = (n: number) => {
    if (selected === null || !puzzle || won || puzzle[selected]) return;
    if (notesMode && n !== 0) {
      if (values[selected]) return;
      pushHistory();
      const next = [...notes];
      next[selected] ^= 1 << n;
      setNotes(next);
      return;
    }
    if (values[selected] === n) return;
    pushHistory();
    const next = [...values];
    next[selected] = n;
    setValues(next);
    if (n !== 0) {
      // clear this cell's notes, and that digit from peers' notes
      const nn = [...notes];
      nn[selected] = 0;
      for (let j = 0; j < 81; j++) {
        if (rowOf(j) === rowOf(selected) || colOf(j) === colOf(selected) || boxOf(j) === boxOf(selected)) {
          nn[j] &= ~(1 << n);
        }
      }
      setNotes(nn);
      if (n !== solution[selected]) setMistakes((m) => m + 1);
      checkWin(next);
    }
  };

  const undo = () => {
    const snap = history[history.length - 1];
    if (!snap || won) return;
    setHistory(history.slice(0, -1));
    setValues(snap.values);
    setNotes(snap.notes);
  };

  const hint = () => {
    if (!puzzle || won) return;
    // prefer the selected cell, else the first empty / wrong one
    let target = selected !== null && !puzzle[selected] && values[selected] !== solution[selected] ? selected : -1;
    if (target === -1) target = values.findIndex((v, i) => v !== solution[i]);
    if (target === -1) return;
    pushHistory();
    const next = [...values];
    next[target] = solution[target];
    setValues(next);
    const nn = [...notes];
    nn[target] = 0;
    setNotes(nn);
    setSelected(target);
    setSeconds((s) => s + 15); // hints cost time
    checkWin(next);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key >= "1" && e.key <= "9") input(Number(e.key));
    else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") input(0);
    else if (e.key.toLowerCase() === "n") setNotesMode((m) => !m);
    else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") undo();
    else if (e.key.startsWith("Arrow")) {
      const cur = selected ?? 40;
      const r = rowOf(cur);
      const c = colOf(cur);
      const map: Record<string, number> = {
        ArrowUp: ((r + 8) % 9) * 9 + c,
        ArrowDown: ((r + 1) % 9) * 9 + c,
        ArrowLeft: r * 9 + ((c + 8) % 9),
        ArrowRight: r * 9 + ((c + 1) % 9),
      };
      setSelected(map[e.key]);
    } else return;
    e.preventDefault();
  };

  // how many of each digit are correctly placed (to grey out finished numbers)
  const counts = useMemo(() => {
    const c = new Array(10).fill(0);
    values.forEach((v, i) => {
      if (v && v === solution[i]) c[v]++;
    });
    return c;
  }, [values, solution]);

  const selVal = selected !== null ? values[selected] : 0;

  return (
    <section id="play" aria-labelledby="play-h" className="light py-[clamp(96px,12vw,170px)]">
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="play-h" className="section-title">
            Take a break
          </h2>
          <p className="max-w-sm text-base text-[var(--soft)] sm:pb-3 sm:text-right">
            One quick Sudoku before you say hi. Click a cell, then pick a number — or use your keyboard.
          </p>
        </div>

        <div className="mt-[clamp(36px,5vw,64px)] grid items-start gap-8 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-14">
          {/* ---------- board ---------- */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div
              ref={boardRef}
              role="grid"
              aria-label="Sudoku board"
              tabIndex={0}
              onKeyDown={onKey}
              className="grid aspect-square w-full grid-cols-9 overflow-hidden rounded-2xl border-[3px] border-night bg-white/60 outline-none focus-visible:ring-4 focus-visible:ring-accent/40"
            >
              {(puzzle ? values : new Array(81).fill(0)).map((v: number, i: number) => {
                const given = puzzle ? puzzle[i] !== 0 : false;
                const isSel = selected === i;
                const related =
                  selected !== null &&
                  (rowOf(i) === rowOf(selected) || colOf(i) === colOf(selected) || boxOf(i) === boxOf(selected));
                const same = selVal !== 0 && v === selVal;
                const wrong = !given && v !== 0 && (v !== solution[i] || conflicts(values, i));
                const c = colOf(i);
                const r = rowOf(i);
                const borders = [
                  c % 3 === 2 && c !== 8 ? "border-r-2 border-r-night" : c !== 8 ? "border-r border-r-night/15" : "",
                  r % 3 === 2 && r !== 8 ? "border-b-2 border-b-night" : r !== 8 ? "border-b border-b-night/15" : "",
                ].join(" ");
                const bg = isSel
                  ? "bg-accent/35"
                  : same
                    ? "bg-accent/20"
                    : related
                      ? "bg-night/[0.06]"
                      : "";
                return (
                  <button
                    key={i}
                    type="button"
                    role="gridcell"
                    tabIndex={-1}
                    aria-label={`Row ${r + 1}, column ${c + 1}, ${v ? v : "empty"}${given ? ", given" : ""}`}
                    onClick={() => {
                      setSelected(i);
                      boardRef.current?.focus({ preventScroll: true });
                    }}
                    className={`relative grid place-items-center text-[clamp(18px,4.6vw,30px)] transition-colors ${borders} ${bg} ${
                      given ? "font-bold text-night" : wrong ? "font-semibold text-red-600" : "font-semibold text-accent-deep"
                    }`}
                  >
                    {v !== 0 ? (
                      v
                    ) : notes[i] ? (
                      <span className="grid h-full w-full grid-cols-3 p-[6%] text-[clamp(7px,1.5vw,11px)] font-medium leading-none text-night/55">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <span key={n} className="grid place-items-center">
                            {notes[i] & (1 << n) ? n : ""}
                          </span>
                        ))}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {won && (
              <div className="absolute inset-0 grid place-items-center rounded-2xl bg-night/85 p-6 text-center text-cream backdrop-blur-sm">
                <div>
                  <p className="display text-[clamp(44px,8vw,80px)] text-accent">Solved!</p>
                  <p className="mt-2 text-cream/80">
                    {level[0].toUpperCase() + level.slice(1)} in {fmt(seconds)} with {mistakes} mistake{mistakes === 1 ? "" : "s"}.
                  </p>
                  {best[level] === seconds && <p className="mt-1 text-sm font-semibold text-accent">New best time ✦</p>}
                  <button type="button" onClick={() => newGame(level)} className="btn mt-6 bg-cream text-night hover:bg-accent">
                    Play again
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ---------- controls ---------- */}
          <div className="mx-auto flex w-full max-w-[560px] flex-col gap-6 lg:mx-0">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div role="tablist" aria-label="Difficulty" className="inline-flex rounded-full bg-night/[0.07] p-1">
                {LEVELS.map((l) => (
                  <button
                    key={l}
                    role="tab"
                    type="button"
                    aria-selected={level === l}
                    onClick={() => newGame(l)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                      level === l ? "bg-night text-cream" : "text-night/60 hover:text-night"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <div className="flex gap-6 text-sm">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--soft)]">Time</p>
                  <p className="font-mono text-lg font-semibold tabular-nums">{fmt(seconds)}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--soft)]">Mistakes</p>
                  <p className="font-mono text-lg font-semibold tabular-nums">{mistakes}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--soft)]">Best</p>
                  <p className="font-mono text-lg font-semibold tabular-nums">
                    {best[level] !== undefined ? fmt(best[level]!) : "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* number pad */}
            <div className="grid grid-cols-9 gap-1.5 lg:grid-cols-3 lg:gap-2.5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
                const done = counts[n] >= 9;
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={done || won}
                    onClick={() => input(n)}
                    aria-label={`Enter ${n}${notesMode ? " as a note" : ""}`}
                    className={`relative grid aspect-square place-items-center rounded-xl text-[clamp(18px,4.4vw,30px)] font-bold transition-all active:scale-95 lg:aspect-[4/3] ${
                      done
                        ? "bg-night/[0.04] text-night/20"
                        : notesMode
                          ? "border-2 border-dashed border-accent-deep/50 text-accent-deep hover:bg-accent/15"
                          : "bg-night text-cream hover:bg-accent hover:text-night"
                    }`}
                  >
                    {n}
                    {!done && (
                      <span className="absolute bottom-1 right-1.5 hidden text-[10px] font-medium opacity-50 lg:block">
                        {9 - counts[n]}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[
                { label: "Undo", onClick: undo, icon: "M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 010 11H11" },
                { label: "Erase", onClick: () => input(0), icon: "M20 20H9L4 15l10-10 7 7-6.5 6.5M7 12l5 5" },
                {
                  label: notesMode ? "Notes on" : "Notes",
                  onClick: () => setNotesMode((m) => !m),
                  icon: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z",
                  active: notesMode,
                },
                { label: "Hint", onClick: hint, icon: "M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z" },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={b.onClick}
                  aria-pressed={b.active}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border py-3 text-xs font-semibold transition-colors ${
                    b.active ? "border-accent-deep bg-accent/15 text-accent-deep" : "border-[var(--line)] hover:bg-night/[0.05]"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={b.icon} />
                  </svg>
                  {b.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
              <p className="text-xs leading-relaxed text-[var(--soft)]">
                Keys: <kbd className="font-mono">1–9</kbd> fill · <kbd className="font-mono">⌫</kbd> erase ·{" "}
                <kbd className="font-mono">N</kbd> notes · arrows move. Hints add 15s.
              </p>
              <button type="button" onClick={() => newGame(level)} className="btn btn-ink">
                New game
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
