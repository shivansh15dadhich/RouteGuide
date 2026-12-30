import { useEffect, useMemo } from "react";
import {
  CircleMarker,
  MapContainer,
  Polyline,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import { getColor } from "../utils/journey";

const JAIPUR = [26.875, 75.825];

// Draws nothing. It moves the map so that every point fits on the screen.
// It is its own component because useMap only works inside MapContainer.
function FitMap({ points }) {
  const map = useMap();

  useEffect(() => {
    // the padding leaves room for the place names at the edges
    if (points.length > 0) map.fitBounds(points, { padding: [100, 60] });
  }, [map, points]);

  return null;
}

function RouteMap({ places, journey }) {
  function getPoint(id) {
    const place = places.find((p) => p.id === id);
    return [place.lat, place.lng];
  }

  // The places on this journey, or every place before the first search.
  // useMemo keeps the same lists until places or journey changes. Without it,
  // FitMap would get a new list on every redraw and undo the user's zooming.
  const { shown, points } = useMemo(() => {
    const stopIds = journey?.legs.flatMap((leg) => leg.stops);
    const shown = stopIds
      ? places.filter((place) => stopIds.includes(place.id))
      : places;
    return { shown, points: shown.map((place) => [place.lat, place.lng]) };
  }, [places, journey]);

  const first = journey?.legs[0].from;
  const last = journey?.legs.at(-1).to;

  // Only the places where I start, change or arrive always show their name.
  // With 15 places, showing every name would cover the map.
  const namedIds = journey?.legs.flatMap((leg) => [leg.from, leg.to]) ?? [];
  const northmost = Math.max(
    ...shown
      .filter((place) => namedIds.includes(place.id))
      .map((place) => place.lat),
  );

  return (
    <MapContainer center={JAIPUR} zoom={12} className="h-full w-full">
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <FitMap points={points} />

      {journey?.legs.map((leg) => (
        <Polyline
          key={`${leg.mode}-${leg.from}-${leg.to}`}
          positions={leg.stops.map(getPoint)}
          pathOptions={{
            color: getColor(leg),
            weight: 7,
            dashArray: leg.mode === "walk" ? "1 13" : null,
          }}
        />
      ))}

      {shown.map((place) => {
        const isEnd = place.id === first || place.id === last;
        // The top place has its name above it, so it does not cover
        // the name of a place beside it
        const isTop = place.lat === northmost;
        const isNamed = namedIds.includes(place.id);
        return (
          <CircleMarker
            // Leaflet can not change a name label after drawing it. A new key
            // makes React draw the place again when its label has to change.
            key={`${place.id}-${isTop}-${isNamed}`}
            pane="markerPane" // a layer above the lines
            center={[place.lat, place.lng]}
            radius={isEnd ? 10 : 7}
            pathOptions={{
              color: isEnd ? "#ffffff" : "#14213d",
              fillColor: isEnd ? "#14213d" : "#ffffff",
              fillOpacity: 1,
              weight: 3,
            }}
          >
            <Tooltip
              permanent={isNamed} // the others show their name on hover
              direction={isTop ? "top" : "right"}
              offset={isTop ? [0, -10] : [10, 0]}
            >
              {place.name}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}

export default RouteMap;
