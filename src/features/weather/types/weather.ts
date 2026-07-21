export type WeatherLocation = {
  id: number
  name: string
  country: string
  admin1?: string
  latitude: number
  longitude: number
  timezone?: string
}

export type CurrentWeather = {
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  weatherCode: number
  high: number
  low: number
}

export type DailyForecast = {
  date: string
  weatherCode: number
  high: number
  low: number
  precipitationProbability: number
}

export type WeatherReport = {
  location: WeatherLocation
  current: CurrentWeather
  daily: DailyForecast[]
}
