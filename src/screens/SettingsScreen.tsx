import { useState } from 'react';
import { useHabits } from '../HabitsContext';
import { savedSummary } from '../logic/storage';

interface SettingsScreenProps {
  onBack: () => void;
}

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const { habits, clear } = useHabits();
  const [confirmOpen, setConfirmOpen] = useState(false);

  async function confirmDelete() {
    await clear();
    setConfirmOpen(false);
    onBack();
  }

  return (
    <div className="p-4 flex flex-col gap-[14px]">
      <div className="p-4 flex flex-col gap-[10px] rounded-[16px] bg-white">
        <h2 className="text-[18px] font-bold text-[#1b2330]">Your data</h2>
        <p className="text-[15px] leading-[22px] text-[#3a4350]">
          Daily Ticks keeps your habits in this browser only, with local storage. They stay when you close the
          app or refresh the page, and go when you clear site data or delete them here.
        </p>
        <p className="text-[15px] font-semibold text-[#1b2330]">Saved now: {savedSummary(habits)}.</p>
      </div>

      <div className="p-4 flex flex-col gap-[10px] rounded-[16px] bg-white">
        <h2 className="text-[18px] font-bold text-[#1b2330]">Start again</h2>
        <p className="text-[15px] leading-[22px] text-[#3a4350]">
          Delete every habit and every tick, and start as on the first day.
        </p>
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          disabled={habits.length === 0}
          className="min-h-[48px] px-[18px] rounded-[12px] flex items-center justify-center bg-[#b3261e] text-[16px] font-bold text-white cursor-pointer transition-opacity enabled:hover:opacity-95 enabled:active:opacity-70 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Delete all habits
        </button>
      </div>

      {confirmOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <div className="w-full max-w-[360px] rounded-[16px] bg-white p-5 flex flex-col gap-3 shadow-lg">
            <h3 id="delete-dialog-title" className="text-[18px] font-bold text-[#1b2330]">
              Delete all habits?
            </h3>
            <p className="text-[15px] leading-[22px] text-[#3a4350]">
              This deletes every habit and every tick on this device. It cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="min-h-[42px] px-4 rounded-[12px] border border-[#c5ccd6] bg-white text-[15px] font-semibold text-[#1b2330] cursor-pointer hover:bg-[#eef1f5]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="min-h-[42px] px-4 rounded-[12px] bg-[#b3261e] text-[15px] font-bold text-white cursor-pointer hover:opacity-95 active:opacity-70"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
