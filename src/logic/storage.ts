import { Habit } from './habits';

export const KEY = 'daily-ticks:habits';
export const VERSION = 1;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export type LoadStatus = 'loading' | 'first' | 'loaded' | 'damaged';

export interface StorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

export const browserStorage: StorageAdapter = {
  async getItem(key: string) {
    return window.localStorage.getItem(key);
  },
  async setItem(key: string, value: string) {
    window.localStorage.setItem(key, value);
  },
  async removeItem(key: string) {
    window.localStorage.removeItem(key);
  },
};

export function isHabit(value: unknown): value is Habit {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    Array.isArray(candidate.done) &&
    candidate.done.every((day) => typeof day === 'string' && DAY.test(day))
  );
}

export function toSaved(habits: Habit[]): string {
  return JSON.stringify({ version: VERSION, habits });
}

export function fromSaved(text: string | null | undefined): { habits: Habit[]; status: Exclude<LoadStatus, 'loading'> } {
  if (text === null || text === undefined) return { habits: [], status: 'first' };
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { habits: [], status: 'damaged' };
  }
  if (!data || typeof data !== 'object') return { habits: [], status: 'damaged' };
  const parsed = data as { version?: unknown; habits?: unknown };
  if (parsed.version !== VERSION || !Array.isArray(parsed.habits)) {
    return { habits: [], status: 'damaged' };
  }
  return { habits: parsed.habits.filter(isHabit), status: 'loaded' };
}

export async function loadHabits(storage: StorageAdapter): Promise<{ habits: Habit[]; status: Exclude<LoadStatus, 'loading'> }> {
  try {
    const text = await storage.getItem(KEY);
    return fromSaved(text);
  } catch {
    return { habits: [], status: 'damaged' };
  }
}

export async function saveHabits(storage: StorageAdapter, habits: Habit[]): Promise<void> {
  if (habits.length === 0) {
    await storage.removeItem(KEY);
  } else {
    await storage.setItem(KEY, toSaved(habits));
  }
}

export async function clearAll(storage: StorageAdapter): Promise<void> {
  await storage.removeItem(KEY);
}

export function savedSummary(habits: Habit[]): string {
  const ticks = habits.reduce((sum, habit) => sum + habit.done.length, 0);
  const h = habits.length === 1 ? '1 habit' : `${habits.length} habits`;
  const t = ticks === 1 ? '1 tick' : `${ticks} ticks`;
  return `${h} and ${t}`;
}
