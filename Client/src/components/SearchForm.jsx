const FIELD =
  "h-12 w-full rounded-lg border border-field bg-white px-3 text-base font-medium text-ink";

function SearchForm({
  places,
  from,
  to,
  loading,
  onFromChange,
  onToChange,
  onSwap,
  onSearch,
}) {
  const disabled = loading || places.length === 0;

  return (
    <section aria-label="Search" className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm font-medium text-muted">
            From
            <select
              className={FIELD}
              value={from}
              onChange={(e) => onFromChange(e.target.value)}
            >
              {places.map((place) => (
                <option key={place.id} value={place.id}>
                  {place.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-muted">
            To
            <select
              className={FIELD}
              value={to}
              onChange={(e) => onToChange(e.target.value)}
            >
              {places.map((place) => (
                <option key={place.id} value={place.id}>
                  {place.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="button"
          aria-label="Swap From and To"
          disabled={disabled}
          onClick={onSwap}
          className="mt-5 flex size-12 flex-none cursor-pointer items-center justify-center rounded-lg border border-field bg-white hover:bg-picked disabled:cursor-default disabled:opacity-60"
        >
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4" />
          </svg>
        </button>
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={onSearch}
        className="h-12 cursor-pointer rounded-lg bg-brand text-[17px] font-semibold text-white hover:bg-blue-800 disabled:cursor-default disabled:opacity-60"
      >
        {loading ? "Finding routes..." : "Find routes"}
      </button>
    </section>
  );
}

export default SearchForm;
