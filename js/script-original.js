const input = document.getElementById("input");
const buscar = document.getElementById("buscar");
const results = document.getElementById("results");

input.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    buscar.click();
  }
});

async function buscarClima(ciudad) {
  try {
    results.innerHTML = "";

    //GET CITY
    const response = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(ciudad) +
        "&count=1&language=fr&format=json",
    );
    console.log(response.status);
    console.log(response.ok);

    if (!response.ok) {
      throw new Error(
        "Impossible de trouver la ville. Statut : " + response.status,
      );
    }

    const data = await response.json();
    console.log(data);

    if (!data.results || data.results.length === 0) {
      throw new Error("	Ville introuvable");
    }

    const city =
      data.results[0].name +
      ", " +
      data.results[0].admin1 +
      ", " +
      data.results[0].country;
    const latitud = data.results[0].latitude;
    const longitud = data.results[0].longitude;

    console.log(latitud);
    console.log(longitud);

    // GET TEMP
    const tempRes = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=" +
        latitud +
        "&longitude=" +
        longitud +
        "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,pressure_msl,apparent_temperature&timezone=auto",
    );

    console.log(tempRes.status);
    console.log(tempRes.ok);

    if (!tempRes.ok) {
      throw new Error(
        "Impossible de récupérer la température. Statut : " + tempRes.status,
      );
    }

    //Prevision
    const forecastRes = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=" +
        latitud +
        "&longitude=" +
        longitud +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto",
    );

    console.log(forecastRes.status);
    console.log(forecastRes.ok);

    if (!forecastRes.ok) {
      throw new Error(
        "Impossible de récupérer les prévisions. Statut : " +
          forecastRes.status,
      );
    }

    const forecastData = await forecastRes.json();

    const dias = forecastData.daily.time;
    const temperaturasMax = forecastData.daily.temperature_2m_max;
    const temperaturasMin = forecastData.daily.temperature_2m_min;
    const estadosTiempo = forecastData.daily.weather_code;

    console.log(dias);
    console.log(estadosTiempo[0]);

    const temperatura = await tempRes.json();
    console.log(temperatura);

    const temp = temperatura.current.temperature_2m;
    const humedad = temperatura.current.relative_humidity_2m;
    const weatherCode = temperatura.current.weather_code;
    const viento = temperatura.current.wind_speed_10m;
    const presion = temperatura.current.pressure_msl;
    const sensacion = temperatura.current.apparent_temperature;

    console.log(weatherCode);

    const clima = obtenerClima(weatherCode);

    const icon = document.createElement("span");
    const descripcion = document.createElement("p");
    descripcion.classList.add("weather__description");

    icon.innerText = clima.icono;
    descripcion.innerText = clima.descripcion;

    const descripcion2 = document.createElement("p");
    descripcion2.classList.add("weather__feels-like");
    descripcion2.innerText = "Ressenti : " + sensacion + "°C";

    const div = document.createElement("div");
    div.classList.add("weather__current");

    const divX = document.createElement("div");
    divX.classList.add("weather__main");
    const divO = document.createElement("div");
    divO.classList.add("weather__temperature-info");
    const indicators = document.createElement("div");
    indicators.classList.add("weather__details");
    const divY = document.createElement("div");
    divY.classList.add("weather__icon");
    const p = document.createElement("p");
    p.classList.add("weather__temperature");
    const p2 = document.createElement("p");
    p2.classList.add("weather__detail-label");
    const p3 = document.createElement("p");
    p3.classList.add("weather__city");
    const p4 = document.createElement("p");
    p4.classList.add("weather__detail-label");
    const p5 = document.createElement("p");
    p5.classList.add("weather__detail-label");
    const indicatorHumedad = document.createElement("div");
    indicatorHumedad.classList.add("weather__detail");
    const indicator = document.createElement("div");
    indicator.classList.add("weather__detail-info");
    const humedadSpan = document.createElement("span");
    humedadSpan.classList.add("weather__detail-value");
    const humedadIcono = document.createElement("span");
    const indicatorViento = document.createElement("div");
    indicatorViento.classList.add("weather__detail");
    const indicatorVientoInfo = document.createElement("div");
    indicatorVientoInfo.classList.add("weather__detail-info");
    const vientoSpan = document.createElement("span");
    vientoSpan.classList.add("weather__detail-value");
    const vientoIcono = document.createElement("span");
    const indicatorPresion = document.createElement("div");
    indicatorPresion.classList.add("weather__detail");
    const indicatorPresionInfo = document.createElement("div");
    indicatorPresionInfo.classList.add("weather__detail-info");
    const presionSpan = document.createElement("span");
    presionSpan.classList.add("weather__detail-value");
    const presionIcono = document.createElement("span");

    p.innerText = temp + "°C";
    // p2.innerText = "humedad" + humedad + "%";
    p2.innerText = "Humidité";
    humedadSpan.innerText = humedad + " %";
    humedadIcono.innerText = "💧";
    p3.innerText = city;
    //viento
    // p4.innerText = "viento" + viento + "km/h";
    p4.innerText = "Vent";
    vientoSpan.innerText = viento + " km/h";
    vientoIcono.innerText = "💨";
    //presion
    //  p5.innerText = "Presion" + presion + "hPa";
    p5.innerText = "Pression";
    presionSpan.innerText = presion + " hPa";
    presionIcono.innerText = "🌡️";

    //nextDays
    const nextDays = document.createElement("div");
    nextDays.classList.add("forecast");
    const heading = document.createElement("h2");
    heading.classList.add("forecast__title");
    heading.innerText = "Prévisions des prochains jours";
    nextDays.appendChild(heading);

    const prevision = document.createElement("div");
    prevision.classList.add("forecast__days");

    //day 1
    const day = document.createElement("div");
    day.classList.add("forecast__day");

    const day1 = document.createElement("span");
    day1.innerText = new Date(dias[0] + "T12:00:00").toLocaleDateString(
      "fr-FR",
      {
        weekday: "long",
      },
    );
    day1.classList.add("forecast__weekday");
    const estadoTiempo = obtenerClima(estadosTiempo[0]);
    // console.log(estadoTiempo.icono);

    day.appendChild(day1);
    const tiempo = document.createElement("span");
    tiempo.innerText = estadoTiempo.icono;
    tiempo.classList.add("forecast__icon");
    day.appendChild(tiempo);

    const tempMaxMin = document.createElement("span");
    tempMaxMin.innerText =
      temperaturasMax[0] + "°" + " / " + temperaturasMin[0] + "°";
    tempMaxMin.classList.add("forecast__temperatures");
    day.appendChild(tempMaxMin);

    //day 2
    const contentDay2 = document.createElement("div");
    contentDay2.classList.add("forecast__day");
    const day2 = document.createElement("span");
    day2.innerText = new Date(dias[1] + "T12:00:00").toLocaleDateString(
      "fr-FR",
      {
        weekday: "long",
      },
    );
    day2.classList.add("forecast__weekday");
    contentDay2.appendChild(day2);
    const estadoTiempo2 = obtenerClima(estadosTiempo[1]);
    const tiempo2 = document.createElement("span");
    tiempo2.innerText = estadoTiempo2.icono;
    tiempo2.classList.add("forecast__icon");
    contentDay2.appendChild(tiempo2);

    const tempMaxMin2 = document.createElement("span");
    tempMaxMin2.innerText =
      temperaturasMax[1] + "°" + " / " + temperaturasMin[1] + "°";
    tempMaxMin2.classList.add("forecast__temperatures");
    contentDay2.appendChild(tempMaxMin2);

    //day 3

    const contentDay3 = document.createElement("div");
    contentDay3.classList.add("forecast__day");
    const day3 = document.createElement("span");
    day3.innerText = new Date(dias[2] + "T12:00:00").toLocaleDateString(
      "fr-FR",
      {
        weekday: "long",
      },
    );
    day3.classList.add("forecast__weekday");
    contentDay3.appendChild(day3);
    const estadoTiempo3 = obtenerClima(estadosTiempo[2]);
    const tiempo3 = document.createElement("span");
    tiempo3.innerText = estadoTiempo3.icono;
    tiempo3.classList.add("forecast__icon");
    contentDay3.appendChild(tiempo3);

    const tempMaxMin3 = document.createElement("span");
    tempMaxMin3.innerText =
      temperaturasMax[2] + "°" + " / " + temperaturasMin[2] + "°";
    tempMaxMin3.classList.add("forecast__temperatures");
    contentDay3.appendChild(tempMaxMin3);

    // day 4

    const contentDay4 = document.createElement("div");
    contentDay4.classList.add("forecast__day");
    const day4 = document.createElement("span");
    day4.innerText = new Date(dias[3] + "T12:00:00").toLocaleDateString(
      "fr-FR",
      {
        weekday: "long",
      },
    );
    day4.classList.add("forecast__weekday");
    contentDay4.appendChild(day4);
    const estadoTiempo4 = obtenerClima(estadosTiempo[3]);
    const tiempo4 = document.createElement("span");
    tiempo4.innerText = estadoTiempo4.icono;
    tiempo4.classList.add("forecast__icon");
    contentDay4.appendChild(tiempo4);

    const tempMaxMin4 = document.createElement("span");
    tempMaxMin4.innerText =
      temperaturasMax[3] + "°" + " / " + temperaturasMin[3] + "°";
    tempMaxMin4.classList.add("forecast__temperatures");
    contentDay4.appendChild(tempMaxMin4);

    // day 5

    const contentDay5 = document.createElement("div");
    contentDay5.classList.add("forecast__day");
    const day5 = document.createElement("span");
    day5.innerText = new Date(dias[4] + "T12:00:00").toLocaleDateString(
      "fr-FR",
      {
        weekday: "long",
      },
    );
    day5.classList.add("forecast__weekday");
    contentDay5.appendChild(day5);
    const estadoTiempo5 = obtenerClima(estadosTiempo[4]);
    const tiempo5 = document.createElement("span");
    tiempo5.innerText = estadoTiempo5.icono;
    tiempo5.classList.add("forecast__icon");
    contentDay5.appendChild(tiempo5);

    const tempMaxMin5 = document.createElement("span");
    tempMaxMin5.innerText =
      temperaturasMax[4] + "°" + " / " + temperaturasMin[4] + "°";
    tempMaxMin5.classList.add("forecast__temperatures");
    contentDay5.appendChild(tempMaxMin5);

    prevision.appendChild(day);
    prevision.appendChild(contentDay2);
    prevision.appendChild(contentDay3);
    prevision.appendChild(contentDay4);
    prevision.appendChild(contentDay5);
    nextDays.appendChild(prevision);

    //city
    div.appendChild(p3);
    //temp
    divO.appendChild(p);
    //humidity
    indicatorHumedad.appendChild(humedadIcono);
    indicator.appendChild(p2);
    indicator.appendChild(humedadSpan);
    indicatorHumedad.appendChild(indicator);

    indicators.appendChild(indicatorHumedad);
    //viento
    indicatorViento.appendChild(vientoIcono);
    indicatorVientoInfo.appendChild(p4);
    indicatorVientoInfo.appendChild(vientoSpan);
    indicatorViento.appendChild(indicatorVientoInfo);

    indicators.appendChild(indicatorViento);

    //presion
    indicatorPresion.appendChild(presionIcono);
    indicatorPresionInfo.appendChild(p5);
    indicatorPresionInfo.appendChild(presionSpan);
    indicatorPresion.appendChild(indicatorPresionInfo);

    indicators.appendChild(indicatorPresion);
    //icon
    divY.appendChild(icon);

    //wind
    // indicators.appendChild(p4);
    //state
    divO.appendChild(descripcion);
    //temp sensation
    divO.appendChild(descripcion2);
    //pressure
    // indicators.appendChild(p5);

    divX.appendChild(divO);
    divX.appendChild(divY);
    div.appendChild(divX);
    div.appendChild(indicators);

    results.appendChild(div);
    results.appendChild(nextDays);
  } catch (error) {
    console.log("Une erreur est survenue : " + error.message);
    const errorMsg = document.createElement("p");
    errorMsg.innerText = "Impossible de récupérer la météo. Veuillez réessayer";
    results.appendChild(errorMsg);
  }
}

buscar.addEventListener("click", function () {
  let ciudad = input.value.trim();

  if (!ciudad) {
    alert("Veuillez saisir une ville...");
    return;
  }
  buscarClima(ciudad);
  input.value = "";
});

function obtenerClima(code) {
  switch (code) {
    case 0:
      return {
        icono: "☀️",
        descripcion: "Ciel dégagé",
      };

    case 1:
    case 2:
      return {
        icono: "🌤️",
        descripcion: "Partiellement nuageux",
      };

    case 3:
      return {
        icono: "☁️",
        descripcion: "Nuageux",
      };

    case 45:
    case 48:
      return {
        icono: "🌫️",
        descripcion: "Brouillard",
      };

    case 51:
    case 53:
    case 55:
    case 61:
    case 63:
    case 65:
      return {
        icono: "🌧️",
        descripcion: "Pluie",
      };

    case 56:
    case 57:
      return {
        icono: "🌧️",
        descripcion: "Pluie verglaçante",
      };

    case 66:
    case 67:
      return {
        icono: "🌧️",
        descripcion: "Pluie verglaçante",
      };

    case 71:
    case 73:
    case 75:
      return {
        icono: "❄️",
        descripcion: "Neige",
      };

    case 77:
      return {
        icono: "🌨️",
        descripcion: "Grésil",
      };

    case 80:
    case 81:
    case 82:
      return {
        icono: "🌦️",
        descripcion: "Averses",
      };

    case 85:
    case 86:
      return {
        icono: "🌨️",
        descripcion: "Averses de neige",
      };

    case 95:
    case 96:
    case 99:
      return {
        icono: "⛈️",
        descripcion: "Orage",
      };

    default:
      return {
        icono: "🌡️",
        descripcion: "Conditions météorologiques inconnues",
      };
  }
}

function obtenerSensacion(temp) {
  if (temp < 10) {
    return {
      descripcion: "Il fait froid",
    };
  } else if (temp <= 24) {
    return {
      descripcion: "Température agréable",
    };
  } else {
    return {
      descripcion: "Il fait chaud",
    };
  }
}
