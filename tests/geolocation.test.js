import { jest } from "@jest/globals";

jest.unstable_mockModule("../js/services/weatherApi.js", function () {
  return {
    getWeatherData: jest.fn(),
    getCityNameFromCoordinates: jest.fn(),
  };
});

const { getUserLocationWeather } = await import("../js/geolocation.js");

const { getWeatherData, getCityNameFromCoordinates } =
  await import("../js/services/weatherApi.js");

describe("getUserLocationWeather", function () {
  test("should return weather data and city name", async function () {
    getWeatherData.mockResolvedValue({
      current: { temperature_2m: 18 },
      forecast: { time: ["2026-12-02"] },
    });

    getCityNameFromCoordinates.mockResolvedValue("Tourcoing");

    const result = await getUserLocationWeather(50.72, 3.16);

    expect(result.cityName).toBe("Tourcoing");
    expect(result.current.temperature_2m).toBe(18);
    expect(result.forecast.time).toEqual(["2026-12-02"]);
  });
  test("should return Ma position when city name cannot be found", async function () {
    getWeatherData.mockResolvedValue({
      current: { temperature_2m: 18 },
      forecast: { time: ["2026-12-02"] },
    });

    getCityNameFromCoordinates.mockRejectedValue(
      new Error("Ville introuvable"),
    );

    const result = await getUserLocationWeather(50.72, 3.16);

    expect(result.cityName).toBe("Ma position");
    expect(result.current.temperature_2m).toBe(18);
    expect(result.forecast.time).toEqual(["2026-12-02"]);
  });
});
