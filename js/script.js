import {
  getCityCoordinates,
  getWeatherData,
  getCityNameFromCoordinates,
} from "./services/weatherApi.js";

import {
  renderCurrentWeather,
  renderForecast,
  renderErrorMessage,
} from "./components/weatherView.js";

import { getUserLocationWeather } from "./geolocation.js";

const input = document.getElementById("input");
const buscar = document.getElementById("buscar");
const results = document.getElementById("results");
const locationButton = document.querySelector(".search__location");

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

// Obtenir la météo selon la position de l'utilisateur
function getUserLocation() {
  if (!navigator.geolocation) {
    results.innerHTML = "";

    const errorMessage = renderErrorMessage(
      "La géolocalisation n'est pas prise en charge par votre navigateur.",
    );

    results.appendChild(errorMessage);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async function (position) {
      try {
        results.innerHTML = "";

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const weatherData = await getUserLocationWeather(latitude, longitude);

        const locationName =
          weatherData.cityName === "Ma position"
            ? "Ma position"
            : "Ma position - " + weatherData.cityName;

        const currentWeather = renderCurrentWeather(
          locationName,
          weatherData.current,
        );

        const forecast = renderForecast(weatherData.forecast);

        results.appendChild(currentWeather);
        results.appendChild(forecast);
      } catch (error) {
        console.error("Erreur de géolocalisation :", error.message);

        const errorMessage = renderErrorMessage(
          "Impossible de récupérer la météo de votre position.",
        );

        results.appendChild(errorMessage);
      }
    },
    function (error) {
      console.error("Erreur de géolocalisation :", error.code, error.message);

      let message = "";

      switch (error.code) {
        case error.PERMISSION_DENIED:
          message =
            "Accès à votre position refusé. Autorisez la géolocalisation dans les réglages de votre navigateur.";
          break;

        case error.POSITION_UNAVAILABLE:
          message =
            "Votre position est actuellement indisponible. Vérifiez que la localisation est activée sur votre appareil.";
          break;

        case error.TIMEOUT:
          message =
            "La recherche de votre position a pris trop de temps. Veuillez réessayer.";
          break;

        default:
          message =
            "Impossible d'obtenir votre position. Veuillez rechercher une ville.";
      }

      results.innerHTML = "";

      const errorMessage = renderErrorMessage(message);
      results.appendChild(errorMessage);
    },
    {
      enableHighAccuracy: false,
      timeout: 15000,
      maximumAge: 60000,
    },
  );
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

// Lancer la recherche selon la position de l'utilisateur
locationButton.addEventListener("click", function () {
  getUserLocation();
});
