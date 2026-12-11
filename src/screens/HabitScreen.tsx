import { FormEvent, useEffect, useState } from 'react';
import { useHabits } from '../HabitsContext';
import { bestStreak, isDone, lastDays, MAX_NAME, streak } from '../logic/habits';

interface HabitScreenProps {
  habitId: string;
  onBack: () => void;
}

export default function HabitScreen({ habitId, onBack }: HabitScreenProps) {
  const { habits, today, toggle, rename } = useHabits();
  const habit = habits.find((h) => h.id === habitId);

  const [text, setText] = useState(habit ? habit.name : '');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (habit) {
      setText(habit.name);
    }
  }, [habitId]);

  if (!habit) {
    return (
      <div className="py-24 px-6 flex flex-col items-center justify-center gap-4">
        <p className="text-[17px] text-center text-[#1b2330]">This habit is not in your list any more.</p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[48px] px-[18px] rounded-[12px] flex items-center justify-center bg-[#1d7a46] text-[16px] font-bold text-white cursor-pointer transition-opacity active:opacity-70"
        >
          Back to the list
        </button>
      </div>
    );
  }

  function save(e?: FormEvent) {
    if (e) e.preventDefault();
    if (!habit) return;
    const problem = rename(habit.id, text);
    setError(problem);
    setSaved(!problem);
  }

  const done = today ? isDone(habit, today) : false;
  const count = today ? streak(habit, today) : 0;
  const week = today ? lastDays(habit, today, 7) : [];

  return (
    <div className="p-4 flex flex-col gap-[14px]">
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        onClick={() => toggle(habit.id)}
        className={`p-[18px] flex flex-col items-start gap-1 rounded-[16px] border-2 border-[#1d7a46] w-full text-left cursor-pointer transition-opacity active:opacity-70 ${
          done ? 'bg-[#1d7a46]' : 'bg-white'
        }`}
      >
        <span className={`text-[19px] font-bold ${done ? 'text-white' : 'text-[#1d7a46]'}`}>
          {done ? 'Done for today' : 'Mark as done for today'}
        </span>
        <span className={`text-[14px] ${done ? 'text-white' : 'text-[#3d6b52]'}`}>
          {done ? 'Tap again to undo' : 'One tap, once a day'}
        </span>
      </button>

      <div className="flex flex-wrap gap-[10px]">
        <Stat label="Streak" value={days(count)} />
        <Stat label="Best streak" value={days(bestStreak(habit))} />
        <Stat label="Ticked in all" value={days(habit.done.length)} />
      </div>

      <div className="p-4 flex flex-col gap-[10px] rounded-[16px] bg-white">
        <span className="text-[15px] font-semibold text-[#26302b]">The last 7 days</span>
        <div
          className="flex justify-between"
          aria-label={`Last 7 days: ${week.filter((d) => d.done).length} of 7 ticked`}
        >
          {week.map((d) => (
            <div key={d.day} className="flex flex-col items-center gap-[6px]">
              <div
                className={`w-[26px] h-[26px] rounded-full border-2 ${
                  d.done ? 'bg-[#1d7a46] border-[#1d7a46]' : 'border-[#b9c1cc] bg-white'
                }`}
              />
              <span
                className={`text-[12px] ${
                  d.day === today ? 'font-bold text-[#1b2330]' : 'text-[#5d6675]'
                }`}
              >
                {d.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={save} className="p-4 flex flex-col gap-[10px] rounded-[16px] bg-white">
        <label htmlFor="rename-habit-input" className="text-[15px] font-semibold text-[#26302b]">
          Name
        </label>
        <input
          id="rename-habit-input"
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSaved(false);
          }}
          maxLength={MAX_NAME + 10}
          aria-label="Habit name"
          className={`min-h-[48px] px-[14px] text-[16px] text-[#1b2330] bg-white border rounded-[12px] outline-none focus:ring-2 focus:ring-[#1d7a46]/30 ${
            error ? 'border-[#b3261e]' : 'border-[#c5ccd6]'
          }`}
        />
        {error ? (
          <p className="text-[14px] text-[#b3261e]" aria-live="polite">
            {error}
          </p>
        ) : null}
        {saved ? (
          <p className="text-[14px] text-[#1d7a46]" aria-live="polite">
            Saved.
          </p>
        ) : null}
        <button
          type="submit"
          className="min-h-[48px] px-[18px] rounded-[12px] flex items-center justify-center bg-[#1d7a46] text-[16px] font-bold text-white cursor-pointer transition-opacity hover:opacity-95 active:opacity-70"
        >
          Save the name
        </button>
      </form>
    </div>
  );
}

function days(n: number): string {
  return n === 1 ? '1 day' : `${n} days`;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 basis-[90px] p-3 flex flex-col gap-[2px] rounded-[14px] bg-white">
      <span className="text-[13px] text-[#5d6675]">{label}</span>
      <span className="text-[15px] font-bold text-[#1b2330]">{value}</span>
    </div>
  );
}
