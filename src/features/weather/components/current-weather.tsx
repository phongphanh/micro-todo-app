import { Droplets, Thermometer, Wind } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import type { WeatherReport } from "@/features/weather/types/weather"
import { getWeatherCodeMeta } from "@/features/weather/utils/weather-code"

export function CurrentWeather({ report }: { report: WeatherReport }) {
  const meta = getWeatherCodeMeta(report.current.weatherCode)
  const Icon = meta.Icon

  return (
    <Card>
      <CardContent className="grid gap-5 p-5 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon className="size-5" aria-label={meta.description} />
            {report.location.name}
            {report.location.admin1 ? `, ${report.location.admin1}` : ""},{" "}
            {report.location.country}
          </div>
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <p className="text-6xl font-semibold tracking-normal">
              {Math.round(report.current.temperature)}°C
            </p>
            <div className="pb-2">
              <p className="font-medium">{meta.label}</p>
              <p className="text-sm text-muted-foreground">
                {meta.description}
              </p>
            </div>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:w-72 lg:grid-cols-1">
          <Metric
            icon={<Thermometer />}
            label="Feels like"
            value={`${Math.round(report.current.feelsLike)}°C`}
          />
          <Metric
            icon={<Droplets />}
            label="Humidity"
            value={`${report.current.humidity}%`}
          />
          <Metric
            icon={<Wind />}
            label="Wind"
            value={`${Math.round(report.current.windSpeed)} km/h`}
          />
          <Metric
            icon={<Thermometer />}
            label="High / low"
            value={`${Math.round(report.current.high)}° / ${Math.round(report.current.low)}°`}
          />
        </div>
      </CardContent>
    </Card>
  )
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2">
      <span className="flex items-center gap-2 text-sm text-muted-foreground [&_svg]:size-4">
        {icon}
        {label}
      </span>
      <span className="font-medium">{value}</span>
    </div>
  )
}
