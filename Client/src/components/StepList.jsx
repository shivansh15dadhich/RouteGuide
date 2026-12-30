import {
  formatChanges,
  formatLegCost,
  formatTime,
  getColor,
  getLegName,
} from "../utils/journey";

function StepList({ journey, places }) {
  // the API sends ids such as "skit", but people read names
  function getName(id) {
    const place = places.find((p) => p.id === id);
    return place ? place.name : id;
  }

  return (
    <section aria-label="Steps" className="flex flex-col gap-3.5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-semibold">Step by step</h2>
        <span className="text-[15px] text-muted">
          {formatChanges(journey.transfers)}
        </span>
      </div>

      <ol className="flex flex-col gap-3.5">
        {journey.legs.map((leg, index) => (
          <li key={index} className="flex gap-3.5">
            <span
              aria-hidden="true"
              className="w-1.5 flex-none rounded-full"
              style={{ backgroundColor: getColor(leg) }}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <div className="flex justify-between gap-3 font-semibold">
                <span>{getLegName(leg)}</span>
                <span className="flex-none">{formatLegCost(leg)}</span>
              </div>
              <div>
                {getName(leg.from)} to {getName(leg.to)}
              </div>
              <div className="text-[15px] text-muted">
                {leg.distance_km.toFixed(1)} km, {formatTime(leg.duration_min)}
                {leg.wait_min > 0 &&
                  `, plus about ${formatTime(leg.wait_min)} waiting`}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <p className="text-sm text-muted">
        Bus fares are official. Auto fares and most times are estimates.
      </p>
    </section>
  );
}

export default StepList;
