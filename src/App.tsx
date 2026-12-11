import { useState } from 'react';
import { HabitsProvider } from './HabitsContext';
import HabitListScreen from './screens/HabitListScreen';
import HabitScreen from './screens/HabitScreen';
import SettingsScreen from './screens/SettingsScreen';

type Screen =
  | { name: 'Habits' }
  | { name: 'Habit'; habitId: string }
  | { name: 'Settings' };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'Habits' });

  const title =
    screen.name === 'Habits' ? 'Daily Ticks' : screen.name === 'Habit' ? 'Habit' : 'Settings';

  return (
    <HabitsProvider>
      <div className="min-h-screen bg-[#eef1f5] flex flex-col">
        <header className="sticky top-0 z-10 bg-white border-b border-[#dfe4ec]">
          <div className="max-w-[600px] mx-auto px-4 h-14 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {screen.name !== 'Habits' ? (
                <button
                  type="button"
                  onClick={() => setScreen({ name: 'Habits' })}
                  aria-label="Back to Daily Ticks"
                  className="min-h-[40px] min-w-[36px] -ml-1 flex items-center justify-center text-[#1b2330] cursor-pointer rounded-lg hover:bg-[#eef1f5] active:opacity-60"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
              ) : null}
              <h1 className="text-[19px] font-bold text-[#1b2330]">{title}</h1>
            </div>

            {screen.name === 'Habits' ? (
              <button
                type="button"
                onClick={() => setScreen({ name: 'Settings' })}
                className="min-h-[40px] px-1 flex items-center justify-center text-[16px] font-semibold text-[#1d7a46] cursor-pointer transition-opacity active:opacity-60"
              >
                Settings
              </button>
            ) : null}
          </div>
        </header>

        <main className="flex-1 w-full max-w-[600px] mx-auto">
          {screen.name === 'Habits' ? (
            <HabitListScreen onOpenHabit={(habitId) => setScreen({ name: 'Habit', habitId })} />
          ) : screen.name === 'Habit' ? (
            <HabitScreen habitId={screen.habitId} onBack={() => setScreen({ name: 'Habits' })} />
          ) : (
            <SettingsScreen onBack={() => setScreen({ name: 'Habits' })} />
          )}
        </main>
      </div>
    </HabitsProvider>
  );
}
