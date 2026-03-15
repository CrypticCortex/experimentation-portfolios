// Cache for 30 minutes
export const revalidate = 1800;


// WMO weather code -> human label
function mapWeatherCode(code) {
  if (code === 0) return "Clear";
  if (code >= 1 && code <= 3) return "Cloudy";
  if (code >= 45 && code <= 48) return "Foggy";
  if (code >= 51 && code <= 57) return "Drizzle";
  if (code >= 61 && code <= 67) return "Rainy";
  if (code >= 71 && code <= 77) return "Snowy";
  if (code >= 80 && code <= 82) return "Showers";
  if (code >= 95 && code <= 99) return "Thunderstorm";
  return "Unknown";
}


export async function GET() {
  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current_weather=true",
      { next: { revalidate: 1800 } }
    );

    if (!res.ok) {
      return Response.json(
        { error: "Weather API returned " + res.status },
        { status: 500 }
      );
    }

    const data = await res.json();
    const current = data.current_weather;

    return Response.json({
      temp: Math.round(current.temperature),
      condition: mapWeatherCode(current.weathercode),
      icon_label: mapWeatherCode(current.weathercode),
    });
  } catch (err) {
    return Response.json(
      { error: "Failed to fetch weather: " + err.message },
      { status: 500 }
    );
  }
}
