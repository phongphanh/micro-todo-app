import { format } from "date-fns"
import { Droplets } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DailyForecast } from "@/features/weather/types/weather"
import { getWeatherCodeMeta } from "@/features/weather/utils/weather-code"

export function WeatherForecast({ days }: { days: DailyForecast[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>7-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 sm:grid-cols-2 xl:grid-cols-7">
        {days.map((day) => {
          const meta = getWeatherCodeMeta(day.weatherCode)
          const Icon = meta.Icon
          return (
            <article key={day.date} className="rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <p className="font-medium">
                  {format(new Date(day.date), "EEE")}
                </p>
                <Icon
                  className="size-5 text-muted-foreground"
                  aria-label={meta.description}
                />
              </div>
              <p className="mt-3 text-sm">{meta.label}</p>
              <p className="mt-1 text-lg font-semibold">
                {Math.round(day.high)}° / {Math.round(day.low)}°
              </p>
              <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                <Droplets className="size-3.5" />
                {day.precipitationProbability}% precip
              </p>
            </article>
          )
        })}
      </CardContent>
    </Card>
  )
}
