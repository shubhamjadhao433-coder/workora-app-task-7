import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { addHabit, dayKey, Habit, renameHabit, toggleDone } from './logic/habits';
import { sampleHabits } from './logic/sample';
import { browserStorage, clearAll, loadHabits, LoadStatus, saveHabits } from './logic/storage';

interface HabitsContextValue {
  habits: Habit[];
  today: string;
  ready: boolean;
  status: LoadStatus;
  note: string;
  add: (name: string) => string;
  rename: (id: string, name: string) => string;
  toggle: (id: string) => void;
  addExamples: () => void;
  clear: () => Promise<void>;
}

const HabitsContext = createContext<HabitsContextValue | null>(null);

function newId(): string {
  return `h${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function HabitsProvider({ children }: { children: ReactNode }) {
  const today = dayKey(new Date());
  const [habits, setHabits] = useState<Habit[]>([]);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<LoadStatus>('loading');

  useEffect(() => {
    let live = true;
    loadHabits(browserStorage).then((saved) => {
      if (!live) return;
      setHabits(saved.habits);
      setStatus(saved.status);
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveHabits(browserStorage, habits);
  }, [habits, ready]);

  const value: HabitsContextValue = {
    habits,
    today,
    ready,
    status,
    note:
      status === 'damaged' && habits.length === 0
        ? 'The saved habits could not be read, so the list starts empty. What you add now is saved as usual.'
        : '',
    add(name: string) {
      const result = addHabit(habits, name, newId());
      if (!result.error) setHabits(result.habits);
      return result.error;
    },
    rename(id: string, name: string) {
      const result = renameHabit(habits, id, name);
      if (!result.error) setHabits(result.habits);
      return result.error;
    },
    toggle(id: string) {
      setHabits(toggleDone(habits, id, today));
    },
    addExamples() {
      setHabits(sampleHabits(today));
    },
    async clear() {
      await clearAll(browserStorage);
      setHabits([]);
      setStatus('first');
    },
  };

  return <HabitsContext.Provider value={value}>{children}</HabitsContext.Provider>;
}

export function useHabits(): HabitsContextValue {
  const value = useContext(HabitsContext);
  if (!value) throw new Error('useHabits() works only inside <HabitsProvider>, as App.tsx sets it up');
  return value;
}
