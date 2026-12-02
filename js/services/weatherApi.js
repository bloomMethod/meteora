
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";
const REVERSE_GEOCODING_URL =
  "https://nominatim.openstreetmap.org/reverse";

// Rechercher une ville et obtenir ses coordonnées
export async function getCityCoordinates(cityName) {
  const url =
    GEOCODING_URL +
    "?name=" +
    encodeURIComponent(cityName) +
    "&count=1&language=fr&format=json";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      "Impossible de trouver la ville. Statut : " + response.status,
    );
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("Ville introuvable");
  }

  const city = data.results[0];

  return {
    name: [city.name, city.admin1, city.country]
      .filter(Boolean)
      .join(", "),
    latitude: city.latitude,
    longitude: city.longitude,
  };
}

// Obtenir la météo actuelle et les prévisions
export async function getWeatherData(latitude, longitude) {
  const currentUrl =
    WEATHER_URL +
    "?latitude=" +
    latitude +
    "&longitude=" +
    longitude +
    "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,pressure_msl,apparent_temperature&timezone=auto";

  const forecastUrl =
    WEATHER_URL +
    "?latitude=" +
    latitude +
    "&longitude=" +
    longitude +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto";

  const [currentResponse, forecastResponse] = await Promise.all([
    fetch(currentUrl),
    fetch(forecastUrl),
  ]);

  if (!currentResponse.ok) {
    throw new Error(
      "Impossible de récupérer la température. Statut : " +
        currentResponse.status,
    );
  }

  if (!forecastResponse.ok) {
    throw new Error(
      "Impossible de récupérer les prévisions. Statut : " +
        forecastResponse.status,
    );
  }

  const [current, forecast] = await Promise.all([
    currentResponse.json(),
    forecastResponse.json(),
  ]);

  return {
    current: current.current,
    forecast: forecast.daily,
  };
}

// Obtenir le nom de la ville à partir des coordonnées
export async function getCityNameFromCoordinates(latitude, longitude) {
  const url =
    REVERSE_GEOCODING_URL +
    "?lat=" +
    latitude +
    "&lon=" +
    longitude +
    "&format=jsonv2&addressdetails=1&zoom=10&accept-language=fr";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      "Impossible de trouver le nom de la ville. Statut : " +
        response.status,
    );
  }

  const data = await response.json();

  const address = data.address;

  if (!address) {
    throw new Error("Nom de ville introuvable");
  }

  return (
    address.city ||
    address.town ||
    address.village ||
    address.municipality ||
    address.hamlet ||
    address.county ||
    "Ma position"
  );
}