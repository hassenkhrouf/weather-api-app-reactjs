# Weather App (React + Material UI)

A single-city weather dashboard built with React, Material UI, and the OpenWeatherMap API, with Arabic translations.

**Live demo:** <https://weather-api-app-reactjs.vercel.app>

## Features

- Current temperature, condition, humidity, and wind
- Weather icon and city details
- Browser language detection with i18next (Arabic translations included)
- Material UI layout and theme

## Tech stack

- React 19
- Material UI 7
- Axios
- i18next / react-i18next
- Moment.js
- OpenWeatherMap API
- Create React App

## Getting started

```bash
npm install
npm start
```

Open <http://localhost:3000>.

## API key

The app calls OpenWeatherMap from the browser. The key is currently hardcoded in `src/Weather.js`; move it to an environment variable before publishing changes:

```
REACT_APP_OPENWEATHER_API_KEY=your_key_here
```

Client-side keys are visible in the browser bundle, so restrict the key by HTTP referrer in the OpenWeatherMap dashboard and rotate it if it has been shared.

## Project structure

```
src/
  App.js       Theme provider
  Weather.js   API request and weather card
  i18n.js      i18next configuration
public/locales Translation files
```

## Notes

- The location is fixed to Tunis in `src/Weather.js`.
- No search, geolocation, or forecast.
- Learning project, not production-ready.
