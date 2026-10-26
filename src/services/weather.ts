export interface WeatherData {
  city: string;
  tempC: number;
  condition: string;
  iconType: 'sun' | 'cloud' | 'cloud-rain' | 'cloud-snow' | 'cloud-sun' | 'wind';
  humidity: number;
  windKmh: number;
  timestamp: string;
}

export interface DestinationCoords {
  id: string;
  name: string;
  lat: number;
  lon: number;
  fallbackTemp: number;
  fallbackCondition: string;
  fallbackIcon: 'sun' | 'cloud' | 'cloud-rain' | 'cloud-snow' | 'cloud-sun' | 'wind';
}

export const TOP_DESTINATION_COORDS: DestinationCoords[] = [
  {
    id: 'srinagar',
    name: 'Srinagar',
    lat: 34.0837,
    lon: 74.7973,
    fallbackTemp: 18,
    fallbackCondition: 'Pleasant & Clear',
    fallbackIcon: 'sun'
  },
  {
    id: 'gulmarg',
    name: 'Gulmarg',
    lat: 34.0484,
    lon: 74.3805,
    fallbackTemp: 8,
    fallbackCondition: 'Cool Alpine Air',
    fallbackIcon: 'cloud-sun'
  },
  {
    id: 'pahalgam',
    name: 'Pahalgam',
    lat: 34.016,
    lon: 75.315,
    fallbackTemp: 14,
    fallbackCondition: 'Breezy & Sunny',
    fallbackIcon: 'sun'
  },
  {
    id: 'sonamarg',
    name: 'Sonamarg',
    lat: 34.3117,
    lon: 75.2941,
    fallbackTemp: 7,
    fallbackCondition: 'Crisp Mountain Breeze',
    fallbackIcon: 'wind'
  },
  {
    id: 'yusmarg',
    name: 'Yusmarg',
    lat: 33.8291,
    lon: 74.6625,
    fallbackTemp: 12,
    fallbackCondition: 'Fresh Meadow Mist',
    fallbackIcon: 'cloud'
  }
];

function mapWeatherCode(code: number): {
  condition: string;
  iconType: WeatherData['iconType'];
} {
  // WMO Weather interpretation codes (WW)
  if (code === 0) return { condition: 'Clear Sky', iconType: 'sun' };
  if (code === 1 || code === 2) return { condition: 'Partly Cloudy', iconType: 'cloud-sun' };
  if (code === 3) return { condition: 'Overcast', iconType: 'cloud' };
  if (code >= 45 && code <= 48) return { condition: 'Foggy Mist', iconType: 'cloud' };
  if (code >= 51 && code <= 67) return { condition: 'Light Rain', iconType: 'cloud-rain' };
  if (code >= 71 && code <= 77) return { condition: 'Snow Showers', iconType: 'cloud-snow' };
  if (code >= 80 && code <= 82) return { condition: 'Passing Showers', iconType: 'cloud-rain' };
  if (code >= 85 && code <= 86) return { condition: 'Snow Flurries', iconType: 'cloud-snow' };
  if (code >= 95) return { condition: 'Thunderstorm', iconType: 'cloud-rain' };
  return { condition: 'Pleasant Weather', iconType: 'cloud-sun' };
}

// In-memory cache for fast renders and avoiding repeated network calls
const weatherCache = new Map<string, { data: WeatherData; expiresAt: number }>();
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export async function fetchLiveWeather(
  dest: DestinationCoords
): Promise<WeatherData> {
  const cached = weatherCache.get(dest.id);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${dest.lat}&longitude=${dest.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Weather fetch failed: ${res.statusText}`);

    const json = await res.json();
    const current = json.current;
    const { condition, iconType } = mapWeatherCode(current?.weather_code ?? 0);

    const data: WeatherData = {
      city: dest.name,
      tempC: Math.round(current?.temperature_2m ?? dest.fallbackTemp),
      condition,
      iconType,
      humidity: Math.round(current?.relative_humidity_2m ?? 55),
      windKmh: Math.round(current?.wind_speed_10m ?? 8),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    weatherCache.set(dest.id, {
      data,
      expiresAt: Date.now() + CACHE_TTL_MS
    });

    return data;
  } catch {
    // Graceful offline fallback
    const fallback: WeatherData = {
      city: dest.name,
      tempC: dest.fallbackTemp,
      condition: dest.fallbackCondition,
      iconType: dest.fallbackIcon,
      humidity: 58,
      windKmh: 9,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    return fallback;
  }
}

export async function fetchAllValleyWeather(): Promise<Record<string, WeatherData>> {
  const promises = TOP_DESTINATION_COORDS.map(async (dest) => {
    const data = await fetchLiveWeather(dest);
    return [dest.id, data] as const;
  });

  const results = await Promise.all(promises);
  return Object.fromEntries(results);
}
