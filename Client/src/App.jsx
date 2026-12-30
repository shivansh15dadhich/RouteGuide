import { useEffect, useState } from "react";
import { getJourneys, getPlaces } from "./api";
import OptionCard from "./components/OptionCard";
import RouteMap from "./components/RouteMap";
import SearchForm from "./components/SearchForm";
import StepList from "./components/StepList";
import { getCards } from "./utils/journey";

function App() {
  const [places, setPlaces] = useState([]);
  const [from, setFrom] = useState("skit");
  const [to, setTo] = useState("jaipur_junction");
  const [cards, setCards] = useState([]);
  const [picked, setPicked] = useState(0); // which card is chosen, by position
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPlaces() {
      try {
        setPlaces(await getPlaces());
      } catch (err) {
        setError(err.message);
      }
    }
    loadPlaces();
  }, []);

  async function search(start, end) {
    if (start === end) {
      setCards([]);
      setError("Choose two different places.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const result = await getJourneys(start, end);
      if (result.journeys.length === 0) {
        throw new Error("No route found between these places.");
      }
      setCards(getCards(result.best));
      setPicked(0);
    } catch (err) {
      setCards([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function swap() {
    setFrom(to);
    setTo(from);
    // from and to still hold the old values here, so pass the new order myself
    search(to, from);
  }

  // not state: it can always be worked out from cards and picked
  const journey = cards[picked]?.journey;

  return (
    <div className="flex min-h-screen flex-col bg-ground text-ink md:flex-row">
      <main className="flex flex-col gap-6 bg-white p-6 md:w-[400px] md:flex-none lg:w-[460px]">
        <header className="flex items-baseline justify-between gap-3">
          <h1 className="text-[26px] font-bold">RouteGuide</h1>
          <span className="text-muted">Jaipur</span>
        </header>

        <SearchForm
          places={places}
          from={from}
          to={to}
          loading={loading}
          onFromChange={setFrom}
          onToChange={setTo}
          onSwap={swap}
          onSearch={() => search(from, to)}
        />

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-4 py-3.5 font-medium text-red-800"
          >
            {error}
          </p>
        )}

        {journey && (
          <>
            <section aria-label="Your options" className="flex flex-col gap-2.5">
              <h2 className="text-lg font-semibold">
                {cards.length === 1 ? "1 way" : `${cards.length} ways`} to get
                there
              </h2>
              {cards.map((card, index) => (
                <OptionCard
                  key={card.labels[0]}
                  labels={card.labels}
                  journey={card.journey}
                  picked={index === picked}
                  onPick={() => setPicked(index)}
                />
              ))}
            </section>

            <StepList journey={journey} places={places} />
          </>
        )}
      </main>

      <section
        aria-label="Map"
        className="h-[440px] md:sticky md:top-0 md:h-screen md:flex-1"
      >
        <RouteMap places={places} journey={journey} />
      </section>
    </div>
  );
}

export default App;
