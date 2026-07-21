import { MapPin, Navigation, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import type { WeatherLocation } from "@/features/weather/types/weather"

type LocationSearchProps = {
  query: string
  results: WeatherLocation[]
  isSearching: boolean
  onQueryChange: (query: string) => void
  onSelect: (location: WeatherLocation) => void
  onUseLocation: () => void
}

export function LocationSearch({
  query,
  results,
  isSearching,
  onQueryChange,
  onSelect,
  onUseLocation,
}: LocationSearchProps) {
  return (
    <Card>
      <CardContent className="grid gap-3 p-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative flex-1">
            <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <span className="sr-only">Search city</span>
            <Input
              className="pl-8"
              placeholder="Search for a city"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
          </label>
          <Button type="button" variant="outline" onClick={onUseLocation}>
            <Navigation />
            Use my location
          </Button>
        </div>
        {isSearching && <Skeleton className="h-16 rounded-lg" />}
        {!isSearching && query.trim().length >= 2 && !results.length && (
          <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            No matching locations found.
          </div>
        )}
        {!!results.length && (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((location) => (
              <button
                key={`${location.id}-${location.latitude}`}
                type="button"
                className="rounded-lg border p-3 text-left transition hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
                onClick={() => onSelect(location)}
              >
                <span className="flex items-center gap-2 font-medium">
                  <MapPin className="size-4 text-muted-foreground" />
                  {location.name}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {[location.admin1, location.country]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
