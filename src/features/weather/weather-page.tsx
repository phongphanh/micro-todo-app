import { RefreshCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CurrentWeather } from "@/features/weather/components/current-weather"
import { LocationSearch } from "@/features/weather/components/location-search"
import { WeatherForecast } from "@/features/weather/components/weather-forecast"
import { WeatherSkeleton } from "@/features/weather/components/weather-skeleton"
import { useWeather } from "@/features/weather/hooks/use-weather"

export function WeatherPage() {
  const weather = useWeather()

  return (
    <div className="grid gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal">Weather</h1>
          <p className="text-sm text-muted-foreground">
            Search a city or use your current location when planning work around
            the day.
          </p>
        </div>
        <Button variant="outline" onClick={weather.retry}>
          <RefreshCcw />
          Retry
        </Button>
      </div>

      <LocationSearch
        query={weather.query}
        results={weather.results}
        isSearching={weather.isSearching}
        onQueryChange={weather.setQuery}
        onSelect={weather.selectLocation}
        onUseLocation={weather.useCurrentLocation}
      />

      {weather.error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {weather.error}
        </div>
      )}

      {weather.isLoadingForecast && !weather.report ? (
        <WeatherSkeleton />
      ) : weather.report ? (
        <>
          <CurrentWeather report={weather.report} />
          <WeatherForecast days={weather.report.daily} />
        </>
      ) : (
        <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
          Select a location to load a forecast.
        </div>
      )}
    </div>
  )
}
