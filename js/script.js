import { getCityCoordinates, getWeatherData } from "./services/weatherApi.js";

import {
  renderCurrentWeather,
  renderForecast,
  renderErrorMessage,
} from "./components/weatherView.js";

const input = document.getElementById("input");
const buscar = document.getElementById("buscar");
const results = document.getElementById("results");

// Rechercher et afficher la météo d'une ville
async function searchWeather(cityName) {
  try {
    results.innerHTML = "";

    const city = await getCityCoordinates(cityName);

    const weatherData = await getWeatherData(city.latitude, city.longitude);

    const currentWeather = renderCurrentWeather(city.name, weatherData.current);

    const forecast = renderForecast(weatherData.forecast);

    results.appendChild(currentWeather);
    results.appendChild(forecast);
  } catch (error) {
    console.error("Une erreur est survenue :", error.message);

    const errorMessage = renderErrorMessage(
      "Impossible de récupérer la météo. Veuillez réessayer",
    );

    results.appendChild(errorMessage);
  }
}

// Lancer la recherche avec le bouton
buscar.addEventListener("click", function () {
  const cityName = input.value.trim();

  if (!cityName) {
    alert("Veuillez saisir une ville...");
    return;
  }

  searchWeather(cityName);
  input.value = "";
});

// Lancer la recherche avec la touche Entrée
input.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    buscar.click();
  }
});
