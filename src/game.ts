import { useEffect, useState } from 'react';
import { CATEGORIES, type Points } from './data/questions';

export type Team = 0 | 1;
export type Lifeline = 'double' | 'call' | 'swap';
export const TEAM_LABEL = ['الفريق الأول', 'الفريق الثاني'] as const;

export interface Active {
  categoryId: string;
  points: Points;
  side: 0 | 1; // 0 = العمود الأيمن، 1 = الأيسر
  index: number; // رقم السؤال المعروض داخل القيمة
}

export interface GameState {
  screen: 'home' | 'setup' | 'board' | 'result';
  started: boolean;
  names: [string, string];
  selected: string[];
  scores: [number, number];
  turn: Team;
  used: string[];
  lifelines: Record<Lifeline, boolean>[];
  doubled: [boolean, boolean];
  duration: number; // ثواني كل سؤال
  active: Active | null;
}

const fresh = (): GameState => ({
  screen: 'home',
  started: false,
  names: ['', ''],
  selected: CATEGORIES.slice(0, 6).map((c) => c.id),
  scores: [0, 0],
  turn: 0,
  used: [],
  lifelines: [0, 1].map(() => ({ double: true, call: true, swap: true })),
  doubled: [false, false],
  duration: 60,
  active: null,
});

const KEY = 'seen-jeem:v1';

function load(): GameState {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as GameState | null;
    if (!s) return fresh();
    // تجاهل الحفظ القديم إذا حُذفت فئة أو سؤال من ملف البيانات
    const known = s.selected.every((id) => CATEGORIES.some((c) => c.id === id));
    const activeOk =
      !s.active || CATEGORIES.find((c) => c.id === s.active!.categoryId)?.questions[s.active.points][s.active.index];
    // الفتح دائمًا على الشاشة الرئيسية مع الاحتفاظ باللعبة المحفوظة
    return known && activeOk ? { ...fresh(), ...s, screen: 'home' } : fresh();
  } catch {
    return fresh();
  }
}

export const cellKey = (categoryId: string, points: Points, side: number) => `${categoryId}-${points}-${side}`;
export const nameOf = (s: GameState, t: Team) => s.names[t].trim() || TEAM_LABEL[t];

export function useGame() {
  const [state, setState] = useState<GameState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* التخزين غير متاح */
    }
  }, [state]);

  const patch = (p: Partial<GameState>) => setState((s) => ({ ...s, ...p }));

  return {
    state,
    patch,
    reset: () => setState(fresh()),
    // لعبة جديدة من شاشة الإعداد مع الاحتفاظ بالأسماء والفئات والوقت
    newGame: () =>
      setState((s) => ({ ...fresh(), names: s.names, selected: s.selected, duration: s.duration, screen: 'setup' })),
    start: () =>
      setState((s) =>
        s.started ? { ...s, screen: 'board' } : { ...fresh(), names: s.names, selected: s.selected, duration: s.duration, screen: 'board', started: true },
      ),
    adjust: (t: Team, delta: number) =>
      setState((s) => {
        const scores: [number, number] = [...s.scores];
        scores[t] = Math.max(0, scores[t] + delta);
        return { ...s, scores };
      }),
    toggleDouble: (t: Team) =>
      setState((s) => {
        if (!s.lifelines[t].double) return s;
        const doubled: [boolean, boolean] = [...s.doubled];
        doubled[t] = !doubled[t];
        return { ...s, doubled };
      }),
    spend: (t: Team, l: Lifeline) =>
      setState((s) => ({ ...s, lifelines: s.lifelines.map((x, i) => (i === t ? { ...x, [l]: false } : x)) })),
    open: (categoryId: string, points: Points, side: 0 | 1) =>
      patch({ active: { categoryId, points, side, index: side } }),
    finish: (winner: Team | null) =>
      setState((s) => {
        if (!s.active) return s;
        const { categoryId, points, side } = s.active;
        const scores: [number, number] = [...s.scores];
        if (winner !== null) scores[winner] += points * (s.doubled[winner] ? 2 : 1);
        const used = [...s.used, cellKey(categoryId, points, side)];
        return {
          ...s,
          scores,
          used,
          active: null,
          turn: s.turn === 0 ? 1 : 0,
          // الدبل يُستهلك مع هذا السؤال سواء أجاب الفريق أم لا
          lifelines: s.lifelines.map((x, i) => (s.doubled[i] ? { ...x, double: false } : x)),
          doubled: [false, false],
          screen: used.length >= s.selected.length * 6 ? 'result' : 'board',
        };
      }),
    // إغلاق دون احتساب (فُتح السؤال بالخطأ)
    cancel: () => patch({ active: null }),
  };
}

export type Game = ReturnType<typeof useGame>;
