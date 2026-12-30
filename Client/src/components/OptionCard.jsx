import { describeJourney, formatTime, joinLabels } from "../utils/journey";

function OptionCard({ labels, journey, picked, onPick }) {
  const look = picked ? "border-brand bg-picked" : "border-line bg-white";

  return (
    <button
      type="button"
      aria-pressed={picked}
      onClick={onPick}
      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] border-2 px-4 py-3 text-left ${look}`}
    >
      <span className="flex min-w-0 flex-col">
        <span className="text-[17px] font-semibold">{joinLabels(labels)}</span>
        <span className="text-[15px] text-muted">{describeJourney(journey)}</span>
      </span>
      <span className="flex flex-none flex-col items-end">
        <span className="text-xl font-bold">₹{journey.total_cost_inr}</span>
        <span className="text-[15px] text-muted">
          {formatTime(journey.total_time_min)}
        </span>
      </span>
    </button>
  );
}

export default OptionCard;
