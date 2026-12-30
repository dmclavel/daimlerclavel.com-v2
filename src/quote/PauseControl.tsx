interface PauseControlProps {
  isRunning: boolean;
  announcement: string;
  onToggle: () => void;
}

export function PauseControl({
  isRunning,
  announcement,
  onToggle,
}: PauseControlProps) {
  return (
    <div className="flex flex-[1_0_100%] flex-wrap items-center gap-x-4.5 gap-y-2">
      <button
        type="button"
        onClick={onToggle}
        className="min-h-11 min-w-26 cursor-pointer bg-ticket-ink px-5 text-button font-semibold text-ticket focus-visible:outline-accent"
      >
        {isRunning ? 'Pause' : 'Resume'}
      </button>
      <p role="status" className="text-small font-semibold">
        {announcement}
      </p>
    </div>
  );
}
