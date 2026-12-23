# SkyDay

Search for a city, compare seven daily forecasts and save frequently visited places on this browser. Open-Meteo provides weather and city data. No API key or account is required.

[Open SkyDay](https://vijaypanchal26.github.io/SkyDay/) · [Source code](https://github.com/vijaypanchal26/SkyDay)

<img src="screens/explore.png" width="240" alt="Explore results for Montreal"> <img src="screens/forecast.png" width="240" alt="Montreal forecast"> <img src="screens/saved.png" width="240" alt="Saved cities">

## Run locally

Use Node.js 22.12+ or 24 and npm. Open a terminal at the project root.

```sh
npm install
npm run dev
```

Open the local address Vite prints. Opening index.html directly will not run React. Use Chrome's device toolbar at 390 × 844.

## Test the production app

```sh
npm run build
npm run preview
```

Open the localhost preview. The service worker runs only in production. Check Application → Manifest and Service Workers in Chrome DevTools. After one online visit and activation, reload offline to see the saved list. Searches and weather need the network. Reconnect and tap Retry.

## Source map

- src/main.jsx owns the shared city list, MUI theme and hash routes.
- src/Cities.jsx validates the form, displays API feedback and reuses CityList for saved places.
- src/Forecast.jsx reads the city route and converts forecast arrays into rows by date.
- src/api.js fetches data and cancels outdated requests.
- public/manifest.webmanifest defines installation settings. build.mjs combines the generated asset names with worker.js to produce dist/sw.js.

## Quick checks

Try one letter, an invented name and Toronto. Save a city, reload Saved, reopen its forecast and remove it. Verify that seven days appear and the screen does not scroll sideways.

## Credits

React, React DOM, Vite, React Router, Material UI, Emotion and Lucide React. Data from [Open-Meteo](https://open-meteo.com/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with city information from [GeoNames](https://www.geonames.org/). Measurements are rounded and weather codes are grouped into readable labels. OpenAI ChatGPT (Codex) generated this reference implementation, tests and documentation.

## Publish updates

GitHub Pages serves the production files from the main branch in /docs. After testing changes, run `npm run build`, replace the contents of docs with the files from dist, keep docs/.nojekyll, and commit the updated production files along with the source. The app uses relative asset paths and hash routes to support the SkyDay subdirectory.
