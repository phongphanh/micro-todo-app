import { describe, expect, it } from "vitest"

import { getWeatherCodeMeta } from "@/features/weather/utils/weather-code"

describe("weather code mapping", () => {
  it("maps known Open-Meteo codes to accessible labels", () => {
    expect(getWeatherCodeMeta(0).label).toBe("Clear")
    expect(getWeatherCodeMeta(63).description).toBe("Rain or rain showers")
    expect(getWeatherCodeMeta(95).label).toBe("Thunderstorm")
  })

  it("falls back for unknown codes", () => {
    expect(getWeatherCodeMeta(12345).label).toBe("Mixed")
  })
})
