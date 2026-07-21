import type {
  DailyForecast,
  WeatherLocation,
  WeatherReport,
} from "@/features/weather/types/weather"

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast"

type GeocodingResult = {
  id: number
  name: string
  country: string
  admin1?: string
  latitude: number
  longitude: number
  timezone?: string
}

type GeocodingResponse = {
  results?: GeocodingResult[]
}

type ForecastResponse = {
  current: {
    temperature_2m: number
    apparent_temperature: number
    relative_humidity_2m: number
    wind_speed_10m: number
    weather_code: number
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
    precipitation_probability_max: number[]
  }
}

async function fetchJson<T>(url: URL, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 10000)
  signal?.addEventListener("abort", () => controller.abort(), { once: true })
  try {
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) throw new Error(`Request failed with ${response.status}`)
    return (await response.json()) as T
  } finally {
    window.clearTimeout(timeout)
  }
}

export async function searchLocations(
  query: string,
  signal?: AbortSignal
): Promise<WeatherLocation[]> {
  const url = new URL(GEOCODING_URL)
  url.searchParams.set("name", query)
  url.searchParams.set("count", "6")
  url.searchParams.set("language", "en")
  url.searchParams.set("format", "json")

  const data = await fetchJson<GeocodingResponse>(url, signal)
  return (data.results ?? []).map(mapLocation)
}

export async function getForecast(
  location: WeatherLocation,
  signal?: AbortSignal
): Promise<WeatherReport> {
  const url = new URL(FORECAST_URL)
  url.searchParams.set("latitude", String(location.latitude))
  url.searchParams.set("longitude", String(location.longitude))
  url.searchParams.set(
    "current",
    "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code"
  )
  url.searchParams.set(
    "daily",
    "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max"
  )
  url.searchParams.set("timezone", "auto")
  url.searchParams.set("forecast_days", "7")

  const data = await fetchJson<ForecastResponse>(url, signal)
  return mapForecast(location, data)
}

export async function reverseGeocode(
  latitude: number,
  longitude: number
): Promise<WeatherLocation> {
  return {
    id: Math.round(latitude * 10000 + longitude * 10000),
    name: "Current location",
    country: "Nearby forecast",
    latitude,
    longitude,
  }
}

export function mapLocation(result: GeocodingResult): WeatherLocation {
  return {
    id: result.id,
    name: result.name,
    country: result.country,
    admin1: result.admin1,
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone,
  }
}

export function mapForecast(
  location: WeatherLocation,
  data: ForecastResponse
): WeatherReport {
  const daily: DailyForecast[] = data.daily.time.map((date, index) => ({
    date,
    weatherCode: data.daily.weather_code[index] ?? 0,
    high: data.daily.temperature_2m_max[index] ?? 0,
    low: data.daily.temperature_2m_min[index] ?? 0,
    precipitationProbability:
      data.daily.precipitation_probability_max[index] ?? 0,
  }))

  return {
    location,
    current: {
      temperature: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code,
      high: daily[0]?.high ?? data.current.temperature_2m,
      low: daily[0]?.low ?? data.current.temperature_2m,
    },
    daily,
  }
}
