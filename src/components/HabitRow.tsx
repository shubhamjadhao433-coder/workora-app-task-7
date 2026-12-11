import { useHabits } from '../HabitsContext';
import { Habit, isDone, streak, streakText } from '../logic/habits';

interface HabitRowProps {
  habit: Habit;
  onOpenHabit: (habitId: string) => void;
}

export default function HabitRow({ habit, onOpenHabit }: HabitRowProps) {
  const { today, toggle } = useHabits();
  const done = today ? isDone(habit, today) : false;
  const count = today ? streak(habit, today) : 0;
  const words = streakText(count);

  return (
    <div className="flex items-center gap-3 py-[10px] pl-4 pr-[14px] bg-white rounded-[14px]">
      <button
        type="button"
        onClick={() => onOpenHabit(habit.id)}
        aria-label={`${habit.name}, ${words}. Opens this habit`}
        className="flex-1 flex flex-col gap-[3px] py-1 text-left cursor-pointer transition-opacity active:opacity-60"
      >
        <span className="text-[17px] font-semibold text-[#1b2330]">{habit.name}</span>
        <span className={`text-[14px] ${count > 0 ? 'text-[#b4540a] font-semibold' : 'text-[#5d6675]'}`}>
          {words}
        </span>
      </button>

      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={`Done today: ${habit.name}`}
        onClick={() => toggle(habit.id)}
        className={`w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 cursor-pointer transition-opacity active:opacity-60 ${
          done ? 'bg-[#1d7a46] border-[#1d7a46]' : 'bg-white border-[#b9c1cc]'
        }`}
      >
        {done ? (
          <svg
            viewBox="0 0 20 20"
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 10.5l3.5 3.5L15 6.5" />
          </svg>
        ) : null}
      </button>
    </div>
  );
}
