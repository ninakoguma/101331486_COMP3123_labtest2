# comp 3123 lab test 2 - weather app

react weather app using openweathermap api and axios.

## what it does
- search any city or click one of the quick buttons (Toronto, Vancouver, Montreal, New York)
- switch between °C and °F
- shows current temp, high/low, clouds, feels like, humidity, wind speed, and pressure
- shows upcoming forecast slots side by side with icons, rain %, and temps
- shows an error message if a city isn't found

## files
- `src/App.js` - handles search, unit toggle, api requests with axios, and state
- `src/WeatherTempApp.js` - displays the weather card and forecast slots from props
- `src/App.css` - styles the layout and pastel cards

## api used
- openweathermap current weather api (`/data/2.5/weather`) for current temp, high/low, clouds, feels like, humidity, wind speed, pressure, and condition icons
- openweathermap 5-day / 3-hour forecast api (`/data/2.5/forecast`) for upcoming forecast slots

## how to run it
1. install packages:
   ```bash
   npm install