# RouteGuide

**Live app:** https://route-guide-eight.vercel.app

The backend runs on a free server that sleeps when nobody uses it. The first visit can take about a minute to load the places.

RouteGuide compares ways to travel around Jaipur by cost, time and number of changes. Pick two places and it shows the **cheapest**, **fastest** and most **balanced** way to go, with the steps and a map.

For example, from SKIT to Jaipur Junction:

| Option | How | Cost | Time |
|---|---|---|---|
| Balanced | Shared auto, then bus AC-07 | ₹35 | 1 h 26 min |
| Cheapest | Walk, then bus AC-07 | ₹25 | 2 h 2 min |
| Fastest | Auto | ₹257 | 41 min |

It covers 15 places, 3 city bus routes, shared autos, autos and walking.

## Built with

- **Frontend:** React, Vite, Tailwind CSS, Leaflet with OpenStreetMap
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas with Mongoose
- **Tests:** Node's built-in test runner

## How it works

1. Places and the connections between them are stored in MongoDB.
2. The backend turns the connections into a graph and uses depth-first search to find the journeys between two places.
3. Bus stops in a row on the same bus are joined into one ride, because the fare depends on the total distance.
4. Each journey gets a total cost, time and number of changes. Journeys with more than 2 changes are left out.
5. The balanced option has the lowest score: cost + minutes + 10 for each change.

## API

| Request | Returns |
|---|---|
| `GET /api/locations` | All places |
| `GET /api/locations/:id` | One place |
| `GET /api/journeys?from=skit&to=jaipur_junction` | All journeys and the best ones |
| `GET /health` | `{ "status": "ok" }` |

## Run it on your computer

You need Node.js 22.12 or newer and a MongoDB database.

**Backend**

```bash
cd Server
npm install
```

Create `Server/.env`:

```
MONGO_URI=your MongoDB connection string
```

Then load the data and start the server. `npm run seed` replaces the places and connections already in that database.

```bash
npm run seed
npm run dev
```

**Frontend**, in a second terminal:

```bash
cd Client
npm install
npm run dev
```

Open http://localhost:5173.

**Tests:** run `npm test` in `Server`.

## Settings for hosting

| Variable | Where | Value |
|---|---|---|
| `MONGO_URI` | Backend | The database connection string |
| `CLIENT_URL` | Backend | The website address, without a `/` at the end |
| `VITE_API_URL` | Frontend | The backend address, without a `/` at the end |

## About the data

- Bus routes and how often they run come from the official Jaipur city bus route list, and bus fares from the official fare chart.
- Auto fares and most distances and times are estimates.
- Map lines are straight between stops. They do not follow the roads.
- Map and road data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors.

## Planned

- User accounts and saved routes
