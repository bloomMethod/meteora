/**
 * @jest-environment jsdom
 */

import { describe, test, expect } from "@jest/globals";

import {
  renderCurrentWeather,
  renderForecast,
  renderErrorMessage,
} from "../js/components/weatherView.js";

describe("renderCurrentWeather", function () {
  test("devrait afficher les informations météorologiques actuelles", function () {
    const current = {
      temperature_2m: 18,
      apparent_temperature: 17,
      weather_code: 0,
      relative_humidity_2m: 65,
      wind_speed_10m: 12,
      pressure_msl: 1015,
    };

    const result = renderCurrentWeather("Paris", current);

    expect(result.querySelector(".weather__city").innerText).toBe("Paris");

    expect(
      result.querySelector(".weather__temperature").innerText,
    ).toBe("18°C");

    expect(
      result.querySelector(".weather__description").innerText,
    ).toBe("Ciel dégagé");

    expect(
      result.querySelector(".weather__feels-like").innerText,
    ).toBe("Ressenti : 17°C");

    expect(result.querySelectorAll(".weather__detail").length).toBe(3);
  });
});
describe("renderForecast", function () {
  test("devrait afficher les prévisions météorologiques", function () {
    const forecast = {
      time: [
        "2026-12-01",
        "2026-12-02",
        "2026-12-03",
        "2026-12-04",
        "2026-12-05",
      ],
      weather_code: [0, 1, 3, 61, 95],
      temperature_2m_max: [20, 19, 17, 15, 14],
      temperature_2m_min: [12, 11, 10, 9, 8],
    };

    const result = renderForecast(forecast);

    expect(
      result.querySelector(".forecast__title").innerText,
    ).toBe("Prévisions des prochains jours");

    expect(result.querySelectorAll(".forecast__day").length).toBe(5);

    expect(
      result.querySelectorAll(".forecast__icon").length,
    ).toBe(5);

    expect(
      result.querySelector(".forecast__temperatures").innerText,
    ).toBe("20° / 12°");
  });
});
describe("renderErrorMessage", function () {
  test("devrait afficher un message d'erreur avec sa classe BEM", function () {
    const message = "Impossible de récupérer la météo. Veuillez réessayer";

    const result = renderErrorMessage(message);

    expect(result.innerText).toBe(message);
    expect(result.classList.contains("weather__error")).toBe(true);
    expect(result.tagName).toBe("P");
  });
});