
import { describe, test, expect, jest, afterEach } from "@jest/globals";

import {
  getCityCoordinates,
  getWeatherData,
} from "../js/services/weatherApi.js";

afterEach(function () {
  jest.restoreAllMocks();
});

describe("getCityCoordinates", function () {
  test("devrait retourner le nom et les coordonnées d'une ville", async function () {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async function () {
        return {
          results: [
            {
              name: "Paris",
              admin1: "Île-de-France",
              country: "France",
              latitude: 48.8566,
              longitude: 2.3522,
            },
          ],
        };
      },
    });

    const result = await getCityCoordinates("Paris");

    expect(result).toEqual({
      name: "Paris, Île-de-France, France",
      latitude: 48.8566,
      longitude: 2.3522,
    });
  });

  test("devrait retourner une erreur si la ville est introuvable", async function () {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async function () {
        return { results: [] };
      },
    });

    await expect(getCityCoordinates("VilleInconnue")).rejects.toThrow(
      "Ville introuvable",
    );
  });

  test("devrait retourner une erreur si la requête échoue", async function () {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
    });

    await expect(getCityCoordinates("Paris")).rejects.toThrow(
      "Impossible de trouver la ville. Statut : 404",
    );
  });
});

describe("getWeatherData", function () {
  test("devrait retourner la météo actuelle et les prévisions", async function () {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async function () {
          return {
            current: {
              temperature_2m: 18,
              relative_humidity_2m: 65,
              weather_code: 1,
            },
          };
        },
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async function () {
          return {
            daily: {
              time: ["2026-12-01"],
              weather_code: [1],
              temperature_2m_max: [20],
              temperature_2m_min: [12],
            },
          };
        },
      });

    const result = await getWeatherData(48.8566, 2.3522);

    expect(result.current.temperature_2m).toBe(18);
    expect(result.forecast.weather_code).toEqual([1]);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  test("devrait retourner une erreur si la requête météo échoue", async function () {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async function () {
          return { daily: {} };
        },
      });

    await expect(getWeatherData(48.8566, 2.3522)).rejects.toThrow(
      "Impossible de récupérer la température. Statut : 500",
    );
  });
});
