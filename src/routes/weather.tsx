import { createFileRoute } from "@tanstack/react-router"

import { WeatherPage } from "@/features/weather/weather-page"

export const Route = createFileRoute("/weather")({
  component: WeatherPage,
})
