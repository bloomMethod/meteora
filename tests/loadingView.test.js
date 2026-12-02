/**
 * @jest-environment jsdom
 */
import { renderLoading } from "../js/components/loadingView.js";

describe("renderLoading", function () {
  beforeEach(function () {
    document.body.innerHTML = "";
  });

  test("should create the loading container", function () {
    const loading = renderLoading();

    expect(loading.classList.contains("weather-loading")).toBe(true);
  });

  test("should create three animated birds", function () {
    const loading = renderLoading();

    const birds = loading.querySelectorAll(".weather-loading__bird");

    expect(birds).toHaveLength(3);
  });

  test("should create an SVG for each bird", function () {
    const loading = renderLoading();

    const svgs = loading.querySelectorAll("svg");

    expect(svgs).toHaveLength(3);
  });

  test("should include animated wings", function () {
    const loading = renderLoading();

    const wings = loading.querySelectorAll(".weather-loading__wing");

    expect(wings).toHaveLength(3);
  });

  test("should display the loading message", function () {
    const loading = renderLoading();

    const message = loading.querySelector(".weather-loading__message");

    expect(message.textContent).toBe("Les oiseaux recherchent la météo...");
  });

  test("should have accessible loading attributes", function () {
    const loading = renderLoading();

    expect(loading.getAttribute("role")).toBe("status");
    expect(loading.getAttribute("aria-live")).toBe("polite");
  });
});
