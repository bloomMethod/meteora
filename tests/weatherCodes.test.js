
import { describe, test, expect } from "@jest/globals";
import { getWeatherDescription } from "../js/outils/weatherCodes.js";

describe("getWeatherDescription", function () {
  test("devrait retourner un soleil pour le code 0", function () {
    expect(getWeatherDescription(0)).toEqual({
      icon: "☀️",
      description: "Ciel dégagé",
    });
  });

  test("devrait retourner un ciel partiellement nuageux pour les codes 1 et 2", function () {
    expect(getWeatherDescription(1).description).toBe(
      "Partiellement nuageux",
    );
    expect(getWeatherDescription(2).description).toBe(
      "Partiellement nuageux",
    );
  });

  test("devrait retourner des nuages pour le code 3", function () {
    expect(getWeatherDescription(3).description).toBe("Nuageux");
  });

  test("devrait retourner du brouillard pour les codes 45 et 48", function () {
    expect(getWeatherDescription(45).description).toBe("Brouillard");
    expect(getWeatherDescription(48).description).toBe("Brouillard");
  });

  test("devrait retourner de la pluie pour les codes de pluie", function () {
    [51, 53, 55, 61, 63, 65].forEach(function (code) {
      expect(getWeatherDescription(code).description).toBe("Pluie");
    });
  });

  test("devrait retourner de la pluie verglaçante pour les codes concernés", function () {
    [56, 57, 66, 67].forEach(function (code) {
      expect(getWeatherDescription(code).description).toBe(
        "Pluie verglaçante",
      );
    });
  });

  test("devrait retourner de la neige pour les codes 71, 73 et 75", function () {
    [71, 73, 75].forEach(function (code) {
      expect(getWeatherDescription(code).description).toBe("Neige");
    });
  });

  test("devrait retourner du grésil pour le code 77", function () {
    expect(getWeatherDescription(77).description).toBe("Grésil");
  });

  test("devrait retourner des averses pour les codes 80, 81 et 82", function () {
    [80, 81, 82].forEach(function (code) {
      expect(getWeatherDescription(code).description).toBe("Averses");
    });
  });

  test("devrait retourner des averses de neige pour les codes 85 et 86", function () {
    [85, 86].forEach(function (code) {
      expect(getWeatherDescription(code).description).toBe(
        "Averses de neige",
      );
    });
  });

  test("devrait retourner un orage pour les codes 95, 96 et 99", function () {
    [95, 96, 99].forEach(function (code) {
      expect(getWeatherDescription(code).description).toBe("Orage");
    });
  });

  test("devrait retourner une météo inconnue pour un code non reconnu", function () {
    expect(getWeatherDescription(999).description).toBe(
      "Conditions météorologiques inconnues",
    );
  });
});
