import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type WeatherCodeMeta = {
  label: string
  description: string
  Icon: LucideIcon
}

export function getWeatherCodeMeta(code: number): WeatherCodeMeta {
  if (code === 0) {
    return { label: "Clear", description: "Clear sky", Icon: Sun }
  }
  if ([1, 2].includes(code)) {
    return {
      label: "Partly cloudy",
      description: "Mainly clear to partly cloudy",
      Icon: CloudSun,
    }
  }
  if (code === 3) {
    return { label: "Cloudy", description: "Overcast skies", Icon: Cloud }
  }
  if ([45, 48].includes(code)) {
    return { label: "Fog", description: "Foggy conditions", Icon: CloudFog }
  }
  if ([51, 53, 55, 56, 57].includes(code)) {
    return {
      label: "Drizzle",
      description: "Drizzle or freezing drizzle",
      Icon: CloudDrizzle,
    }
  }
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return {
      label: "Rain",
      description: "Rain or rain showers",
      Icon: CloudRain,
    }
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return {
      label: "Snow",
      description: "Snowfall or snow showers",
      Icon: CloudSnow,
    }
  }
  if ([95, 96, 99].includes(code)) {
    return {
      label: "Thunderstorm",
      description: "Thunderstorm conditions",
      Icon: CloudLightning,
    }
  }
  return {
    label: "Mixed",
    description: "Mixed weather conditions",
    Icon: CloudSun,
  }
}
