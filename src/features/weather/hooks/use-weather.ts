import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import {
  getForecast,
  reverseGeocode,
  searchLocations,
} from "@/features/weather/api/weather-api"
import type {
  WeatherLocation,
  WeatherReport,
} from "@/features/weather/types/weather"

const STORAGE_KEY = "todo-app.weather-location.v1"
const fallbackLocation: WeatherLocation = {
  id: 5128581,
  name: "New York",
  country: "United States",
  admin1: "New York",
  latitude: 40.71427,
  longitude: -74.00597,
  timezone: "America/New_York",
}

function readStoredLocation(): WeatherLocation {
  if (typeof window === "undefined") return fallbackLocation
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as WeatherLocation) : fallbackLocation
  } catch {
    return fallbackLocation
  }
}

function storeLocation(location: WeatherLocation) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(location))
}

export function useWeather() {
  const [selectedLocation, setSelectedLocation] =
    useState<WeatherLocation>(fallbackLocation)
  const [report, setReport] = useState<WeatherReport | null>(null)
  const [results, setResults] = useState<WeatherLocation[]>([])
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [isLoadingForecast, setIsLoadingForecast] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setSelectedLocation(readStoredLocation())
  }, [])

  const loadForecast = useCallback(async (
    location: WeatherLocation,
    signal?: AbortSignal
  ) => {
    setIsLoadingForecast(true)
    setError(null)
    try {
      const nextReport = await getForecast(location, signal)
      setReport(nextReport)
      setSelectedLocation(location)
      storeLocation(location)
    } catch {
      setError(
        "Weather could not be loaded. Check your connection and try again."
      )
    } finally {
      setIsLoadingForecast(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    void loadForecast(selectedLocation, controller.signal)
    return () => controller.abort()
  }, [loadForecast, selectedLocation.id])

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 2) {
      setResults([])
      return
    }

    const controller = new AbortController()
    const timeout = window.setTimeout(async () => {
      setIsSearching(true)
      try {
        setResults(await searchLocations(trimmed, controller.signal))
      } catch {
        if (!controller.signal.aborted) {
          toast.error("Location search failed")
        }
      } finally {
        setIsSearching(false)
      }
    }, 350)

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [query])

  async function useCurrentLocation() {
    if (!("geolocation" in navigator)) {
      toast.error("Geolocation is unavailable in this browser")
      return
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const location = await reverseGeocode(
          position.coords.latitude,
          position.coords.longitude
        )
        await loadForecast(location)
      },
      () => toast.error("Location permission was denied or unavailable"),
      { timeout: 10000 }
    )
  }

  return {
    selectedLocation,
    report,
    results,
    query,
    setQuery,
    isSearching,
    isLoadingForecast,
    error,
    selectLocation: loadForecast,
    retry: () => loadForecast(selectedLocation),
    useCurrentLocation,
  }
}
