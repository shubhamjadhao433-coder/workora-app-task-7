export const MAX_NAME = 40;
export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export interface Habit {
  id: string;
  name: string;
  done: string[];
}

export interface DayStatus {
  day: string;
  name: string;
  done: boolean;
}

export function dayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(key: string, n: number): string {
  const [year, month, day] = key.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + n));
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  return `${String(date.getUTCFullYear()).padStart(4, '0')}-${mm}-${dd}`;
}

export function checkName(name: string, habits: Habit[], exceptId: string | null = null): string {
  const clean = String(name ?? '').trim();
  if (!clean) return 'Type a name for the habit.';
  if (clean.length > MAX_NAME) return `Keep the name to ${MAX_NAME} characters or fewer.`;
  const lower = clean.toLowerCase();
  const taken = habits.some((habit) => habit.id !== exceptId && habit.name.trim().toLowerCase() === lower);
  if (taken) return 'You already have a habit with this name.';
  return '';
}

export function addHabit(habits: Habit[], name: string, id: string): { habits: Habit[]; error: string } {
  const error = checkName(name, habits);
  if (error) return { habits, error };
  return { habits: [...habits, { id, name: name.trim(), done: [] }], error: '' };
}

export function renameHabit(habits: Habit[], id: string, name: string): { habits: Habit[]; error: string } {
  const error = checkName(name, habits, id);
  if (error) return { habits, error };
  return {
    habits: habits.map((habit) => (habit.id === id ? { ...habit, name: name.trim() } : habit)),
    error: '',
  };
}

export function toggleDone(habits: Habit[], id: string, day: string): Habit[] {
  return habits.map((habit) => {
    if (habit.id !== id) return habit;
    const done = habit.done.includes(day) ? habit.done.filter((d) => d !== day) : [...habit.done, day].sort();
    return { ...habit, done };
  });
}

export function isDone(habit: Habit, day: string): boolean {
  return habit.done.includes(day);
}

export function streak(habit: Habit, today: string): number {
  const done = new Set(habit.done);
  let day = done.has(today) ? today : addDays(today, -1);
  let count = 0;
  while (done.has(day)) {
    count += 1;
    day = addDays(day, -1);
  }
  return count;
}

export function bestStreak(habit: Habit): number {
  let best = 0;
  let run = 0;
  let last: string | null = null;
  for (const day of [...new Set(habit.done)].sort()) {
    run = last && addDays(last, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    last = day;
  }
  return best;
}

export function lastDays(habit: Habit, today: string, n = 7): DayStatus[] {
  const days: DayStatus[] = [];
  for (let back = n - 1; back >= 0; back -= 1) {
    const day = addDays(today, -back);
    const [year, month, date] = day.split('-').map(Number);
    const name = DAY_NAMES[new Date(Date.UTC(year, month - 1, date)).getUTCDay()];
    days.push({ day, name, done: habit.done.includes(day) });
  }
  return days;
}

export function streakText(count: number): string {
  if (count === 0) return 'No streak yet';
  return count === 1 ? '1 day in a row' : `${count} days in a row`;
}
