import {
  getWeatherData,
  getCityNameFromCoordinates,
} from "./services/weatherApi.js";

// Obtenir la météo selon la position de l'utilisateur
export async function getUserLocationWeather(latitude, longitude) {
  const weatherData = await getWeatherData(latitude, longitude);

  let cityName = "Ma position";

  try {
    cityName = await getCityNameFromCoordinates(latitude, longitude);
  } catch (error) {
    console.error(
      "Erreur lors de la recherche de la ville :",
      error.message,
    );
  }

  return {
    cityName: cityName,
    current: weatherData.current,
    forecast: weatherData.forecast,
  };
}