// The only file that talks to the backend.
// VITE_API_URL is set when the app goes live. On my computer it uses port 3000.
const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function getJson(path) {
  let response;
  try {
    response = await fetch(API + path);
  } catch {
    // fetch itself only fails when no answer came back at all
    throw new Error("Could not reach the server. Is it running?");
  }

  const data = await response.json();
  // a 400, 404 or 500 is still an answer, so I must check for it myself
  if (!response.ok) throw new Error(data.message || "Something went wrong.");
  return data;
}

export function getPlaces() {
  return getJson("/api/locations");
}

export function getJourneys(from, to) {
  const query = new URLSearchParams({ from, to });
  return getJson(`/api/journeys?${query}`);
}
