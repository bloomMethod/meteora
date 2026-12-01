import { getWeatherDescription } from "../outils/weatherCodes.js";

// Afficher les conditions météorologiques actuelles
export function renderCurrentWeather(city, current) {
  const weather = getWeatherDescription(current.weather_code);

  const container = document.createElement("div");
  container.classList.add("weather__current");

  const cityName = document.createElement("p");
  cityName.classList.add("weather__city");
  cityName.innerText = city;

  const main = document.createElement("div");
  main.classList.add("weather__main");

  const temperatureInfo = document.createElement("div");
  temperatureInfo.classList.add("weather__temperature-info");

  const temperature = document.createElement("p");
  temperature.classList.add("weather__temperature");
  temperature.innerText = current.temperature_2m + "°C";

  const description = document.createElement("p");
  description.classList.add("weather__description");
  description.innerText = weather.description;

  const feelsLike = document.createElement("p");
  feelsLike.classList.add("weather__feels-like");
  feelsLike.innerText = "Ressenti : " + current.apparent_temperature + "°C";

  temperatureInfo.appendChild(temperature);
  temperatureInfo.appendChild(description);
  temperatureInfo.appendChild(feelsLike);

  const iconContainer = document.createElement("div");
  iconContainer.classList.add("weather__icon");

  const icon = document.createElement("span");
  icon.innerText = weather.icon;
  iconContainer.appendChild(icon);

  main.appendChild(temperatureInfo);
  main.appendChild(iconContainer);

  const details = document.createElement("div");
  details.classList.add("weather__details");

  const indicators = [
    {
      icon: "💧",
      label: "Humidité",
      value: current.relative_humidity_2m + " %",
    },
    {
      icon: "💨",
      label: "Vent",
      value: current.wind_speed_10m + " km/h",
    },
    {
      icon: "🌡️",
      label: "Pression",
      value: current.pressure_msl + " hPa",
    },
  ];

  indicators.forEach(function (item) {
    const detail = document.createElement("div");
    detail.classList.add("weather__detail");

    const detailIcon = document.createElement("span");
    detailIcon.innerText = item.icon;

    const detailInfo = document.createElement("div");
    detailInfo.classList.add("weather__detail-info");

    const label = document.createElement("p");
    label.classList.add("weather__detail-label");
    label.innerText = item.label;

    const value = document.createElement("span");
    value.classList.add("weather__detail-value");
    value.innerText = item.value;

    detailInfo.appendChild(label);
    detailInfo.appendChild(value);

    detail.appendChild(detailIcon);
    detail.appendChild(detailInfo);

    details.appendChild(detail);
  });

  container.appendChild(cityName);
  container.appendChild(main);
  container.appendChild(details);

  return container;
}

// Afficher les prévisions météorologiques
export function renderForecast(forecast) {
  const container = document.createElement("div");
  container.classList.add("forecast");

  const heading = document.createElement("h2");
  heading.classList.add("forecast__title");
  heading.innerText = "Prévisions des prochains jours";

  const daysContainer = document.createElement("div");
  daysContainer.classList.add("forecast__days");

  forecast.time.forEach(function (date, index) {
    const day = document.createElement("div");
    day.classList.add("forecast__day");

    const weekday = document.createElement("span");
    weekday.classList.add("forecast__weekday");
    weekday.innerText = new Date(date + "T12:00:00").toLocaleDateString(
      "fr-FR",
      { weekday: "long" },
    );

    const weather = getWeatherDescription(forecast.weather_code[index]);

    const icon = document.createElement("span");
    icon.classList.add("forecast__icon");
    icon.innerText = weather.icon;

    const temperatures = document.createElement("span");
    temperatures.classList.add("forecast__temperatures");
    temperatures.innerText =
      forecast.temperature_2m_max[index] +
      "° / " +
      forecast.temperature_2m_min[index] +
      "°";

    day.appendChild(weekday);
    day.appendChild(icon);
    day.appendChild(temperatures);

    daysContainer.appendChild(day);
  });

  container.appendChild(heading);
  container.appendChild(daysContainer);

  return container;
}

// Afficher un message d'erreur
export function renderErrorMessage(message) {
  const errorMessage = document.createElement("p");

  errorMessage.classList.add("weather__error");
  errorMessage.innerText = message;

  return errorMessage;
}