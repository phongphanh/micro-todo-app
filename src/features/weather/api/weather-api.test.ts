import { describe, expect, it } from "vitest"

import { mapForecast, mapLocation } from "@/features/weather/api/weather-api"

describe("weather API mapping", () => {
  it("adapts geocoding provider results to app locations", () => {
    expect(
      mapLocation({
        id: 1,
        name: "Hanoi",
        country: "Vietnam",
        admin1: "Ha Noi",
        latitude: 21.02,
        longitude: 105.84,
      })
    ).toEqual({
      id: 1,
      name: "Hanoi",
      country: "Vietnam",
      admin1: "Ha Noi",
      latitude: 21.02,
      longitude: 105.84,
      timezone: undefined,
    })
  })

  it("adapts forecast provider payloads to app reports", () => {
    const report = mapForecast(
      {
        id: 1,
        name: "Hanoi",
        country: "Vietnam",
        latitude: 21.02,
        longitude: 105.84,
      },
      {
        current: {
          temperature_2m: 30,
          apparent_temperature: 34,
          relative_humidity_2m: 70,
          wind_speed_10m: 8,
          weather_code: 61,
        },
        daily: {
          time: ["2026-07-21"],
          weather_code: [61],
          temperature_2m_max: [32],
          temperature_2m_min: [26],
          precipitation_probability_max: [55],
        },
      }
    )

    expect(report.current.high).toBe(32)
    expect(report.current.low).toBe(26)
    expect(report.daily[0]).toMatchObject({
      date: "2026-07-21",
      weatherCode: 61,
      precipitationProbability: 55,
    })
  })
})
