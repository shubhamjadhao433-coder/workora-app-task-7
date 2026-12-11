import { FormEvent, useState } from 'react';
import HabitRow from '../components/HabitRow';
import { useHabits } from '../HabitsContext';
import { MAX_NAME } from '../logic/habits';

interface HabitListScreenProps {
  onOpenHabit: (habitId: string) => void;
}

export default function HabitListScreen({ onOpenHabit }: HabitListScreenProps) {
  const { habits, note, add, ready, status, addExamples } = useHabits();
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function addOne(e?: FormEvent) {
    if (e) e.preventDefault();
    const problem = add(name);
    setError(problem);
    if (!problem) setName('');
  }

  if (!ready) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-[14px]" aria-live="polite">
        <div
          className="w-8 h-8 rounded-full border-[3px] border-[#1d7a46] border-t-transparent animate-spin"
          aria-hidden="true"
        />
        <p className="text-[16px] text-[#5d6675]">Loading your habits</p>
      </div>
    );
  }

  return (
    <div className="p-4 flex flex-col gap-[10px]">
      <form onSubmit={addOne} className="flex flex-col gap-2 mb-2">
        <label htmlFor="new-habit-input" className="text-[15px] font-semibold text-[#26302b]">
          New habit
        </label>
        <div className="flex gap-[10px]">
          <input
            id="new-habit-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="For example: Stretch"
            maxLength={MAX_NAME + 10}
            aria-label="New habit"
            className={`flex-1 min-h-[48px] px-[14px] text-[16px] text-[#1b2330] bg-white border rounded-[12px] outline-none focus:ring-2 focus:ring-[#1d7a46]/30 ${
              error ? 'border-[#b3261e]' : 'border-[#c5ccd6]'
            }`}
          />
          <button
            type="submit"
            className="min-h-[48px] px-5 rounded-[12px] flex items-center justify-center bg-[#1d7a46] text-[16px] font-bold text-white cursor-pointer transition-opacity hover:opacity-95 active:opacity-70"
          >
            Add
          </button>
        </div>
        {error ? (
          <p className="text-[14px] text-[#b3261e]" aria-live="polite">
            {error}
          </p>
        ) : null}
        {note ? (
          <p className="p-[10px] text-[14px] text-[#5c4400] bg-[#fff3c4] rounded-[10px]">{note}</p>
        ) : null}
      </form>

      {habits.length > 0 ? (
        <div className="flex flex-col gap-[10px]">
          {habits.map((habit) => (
            <HabitRow key={habit.id} habit={habit} onOpenHabit={onOpenHabit} />
          ))}
        </div>
      ) : status === 'first' ? (
        <Welcome onExamples={addExamples} />
      ) : (
        <p className="py-6 text-[15px] text-center text-[#5d6675]">
          No habits yet. Add one above: something small you can do every day.
        </p>
      )}
    </div>
  );
}

function Welcome({ onExamples }: { onExamples: () => void }) {
  return (
    <div className="p-[18px] flex flex-col gap-[10px] rounded-[16px] bg-white">
      <h2 className="text-[20px] font-bold text-[#1b2330]">Welcome to Daily Ticks</h2>
      <p className="text-[15px] leading-[22px] text-[#3a4350]">
        Add a habit above: something small you can do every day. Tick it each day you do it, and watch the streak
        grow. Your habits stay on this device.
      </p>
      <button
        type="button"
        onClick={onExamples}
        className="self-start min-h-[44px] px-4 rounded-[12px] flex items-center justify-center border-2 border-[#1d7a46] text-[15px] font-bold text-[#1d7a46] cursor-pointer transition-opacity hover:bg-[#1d7a46]/5 active:opacity-70"
      >
        Start with three examples
      </button>
    </div>
  );
}
