import React from "react";

function WeatherTempApp(props) {
  const w = props.w;
  const list = props.slots || [];
  if (!w) return null;

  const iconUrl = "https://openweathermap.org/img/wn/" + w.icon + "@2x.png";

  return (
    <div className="layout-row">
      <div className="box">
        <div className="top-row">
          <div>
            <h2>✦ {w.city}, {w.country}</h2>
            <p className="desc">{w.desc}</p>
          </div>
          <div className="icon-bubble">
            <img src={iconUrl} alt="weather icon" />
          </div>
        </div>
        <div className="temp-big">
          {w.temp}{w.unit} <span>✿</span>
        </div>
        <p className="sub-line">
          High: {w.high}{w.unit} · Low: {w.low}{w.unit} · Clouds: {w.clouds}%
        </p>
        <div className="stats-grid">
          <div className="stat-item">
            <span>Feels like</span>
            <strong>{w.feels}{w.unit}</strong>
          </div>
          <div className="stat-item">
            <span>Humidity</span>
            <strong>{w.humidity}%</strong>
          </div>
          <div className="stat-item">
            <span>Wind speed</span>
            <strong>{w.wind} {w.speedUnit}</strong>
          </div>
          <div className="stat-item">
            <span>Pressure</span>
            <strong>{w.pressure} hPa</strong>
          </div>
        </div>
      </div>

      <div className="side-box">
        <h3>Hourly forecast</h3>
        <div className="hour-row">
          {list.map((slot) => (
            <div key={slot.time} className="hour-card">
              <span className="hour-time">{slot.time}</span>
              <img
                src={"https://openweathermap.org/img/wn/" + slot.icon + ".png"}
                alt="forecast icon"
              />
              <span className="hour-pop">{slot.pop}%</span>
              <strong className="hour-temp">{slot.temp}°</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WeatherTempApp;