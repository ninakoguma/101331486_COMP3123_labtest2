import React, { Component } from "react";
import axios from "axios";
import WeatherTempApp from "./WeatherTempApp";
import "./App.css";

const cities = ["Toronto", "Vancouver", "Montreal", "New York"];

function formatHour(dtTxt) {
  const parts = dtTxt.split(" ");
  if (parts.length < 2) return dtTxt;
  const hr = parseInt(parts[1].slice(0, 2), 10);
  if (hr === 0) return "12 a.m";
  if (hr === 12) return "12 p.m";
  return hr > 12 ? (hr - 12) + " p.m" : hr + " a.m";
}

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      input: "Toronto",
      city: "Toronto",
      units: "metric",
      weather: null,
      slots: [],
      error: "",
      busy: false,
    };
  }

  componentDidMount() {
    this.loadWeather(this.state.city, this.state.units);
  }

  loadWeather(cityName, unitMode) {
    const key = process.env.REACT_APP_WEATHER_API_KEY;
    this.setState({ busy: true });

    const currentUrl =
      "https://api.openweathermap.org/data/2.5/weather?q=" +
      cityName +
      "&appid=" +
      key +
      "&units=" +
      unitMode;

    const forecastUrl =
      "https://api.openweathermap.org/data/2.5/forecast?q=" +
      cityName +
      "&appid=" +
      key +
      "&units=" +
      unitMode +
      "&cnt=6";

    Promise.all([axios.get(currentUrl), axios.get(forecastUrl)])
      .then(([res, fRes]) => {
        const info = res.data;
        const nextSlots = (fRes.data.list || []).map((item) => ({
          time: formatHour(item.dt_txt),
          temp: Math.round(item.main.temp),
          icon: item.weather[0].icon,
          pop: Math.round((item.pop || 0) * 100),
        }));

        this.setState({
          busy: false,
          error: "",
          slots: nextSlots,
          weather: {
            city: info.name,
            country: info.sys.country,
            temp: Math.round(info.main.temp),
            high: Math.round(info.main.temp_max),
            low: Math.round(info.main.temp_min),
            feels: Math.round(info.main.feels_like),
            humidity: info.main.humidity,
            pressure: info.main.pressure,
            clouds: info.clouds ? info.clouds.all : 0,
            wind: info.wind.speed,
            desc: info.weather[0].description,
            icon: info.weather[0].icon,
            unit: unitMode === "metric" ? "°C" : "°F",
            speedUnit: unitMode === "metric" ? "m/s" : "mph",
          },
        });
      })
      .catch(() => {
        this.setState({
          weather: null,
          slots: [],
          busy: false,
          error: "Couldn't get weather for that city.",
        });
      });
  }

  onSearch = (e) => {
    e.preventDefault();
    const clean = this.state.input.trim();
    if (clean !== "") {
      this.setState({ city: clean });
      this.loadWeather(clean, this.state.units);
    }
  };

  pickCity = (name) => {
    this.setState({ input: name, city: name });
    this.loadWeather(name, this.state.units);
  };

  toggleScale = () => {
    const nextUnits = this.state.units === "metric" ? "imperial" : "metric";
    this.setState({ units: nextUnits });
    this.loadWeather(this.state.city, nextUnits);
  };

  render() {
    const { input, city, units, weather, slots, error, busy } = this.state;

    return (
      <div className="page">
        <div className="header-row">
          <h1>♡ Weather Widget</h1>
          <button type="button" className="unit-btn" onClick={this.toggleScale}>
            {units === "metric" ? "°C → °F" : "°F → °C"}
          </button>
        </div>
        <form onSubmit={this.onSearch}>
          <input
            type="text"
            value={input}
            onChange={(e) => this.setState({ input: e.target.value })}
            placeholder="Search a city..."
          />
          <button type="submit">Search</button>
        </form>
        <div className="pills">
          {cities.map((c) => (
            <button
              key={c}
              type="button"
              className={city === c ? "pill active" : "pill"}
              onClick={() => this.pickCity(c)}
            >
              {c}
            </button>
          ))}
        </div>
        {busy && <p className="status">Loading cute skies...</p>}
        {error !== "" && <p className="err">{error}</p>}
        {!busy && <WeatherTempApp w={weather} slots={slots} />}
      </div>
    );
  }
}

export default App;