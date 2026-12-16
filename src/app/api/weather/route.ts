import { NextRequest, NextResponse } from "next/server";
import { findDistrictCoordinates } from "@/lib/data/india-locations";

export interface WeatherAlert {
  id: string;
  severity: "info" | "warning" | "critical";
  title: string;
  titleHi: string;
  message: string;
  messageHi: string;
}

export interface FarmingRecommendation {
  category: string;
  categoryHi: string;
  advice: string;
  adviceHi: string;
  status: "optimal" | "caution" | "avoid";
}

function describeWeatherCode(code: number): { en: string; hi: string } {
  if (code === 0) return { en: "Clear Sky", hi: "साफ आसमान" };
  if (code <= 3) return { en: "Partly Cloudy", hi: "आंशिक बादल" };
  if (code === 45 || code === 48) return { en: "Fog / Mist", hi: "कोहरा / धुंध" };
  if (code >= 51 && code <= 57) return { en: "Drizzle", hi: "बूंदाबांदी" };
  if (code >= 61 && code <= 67) return { en: "Rain", hi: "बारिश" };
  if (code >= 80 && code <= 82) return { en: "Rain Showers", hi: "तेज बौछारें" };
  if (code >= 95) return { en: "Thunderstorm", hi: "आंधी-तूफान" };
  return { en: "Cloudy", hi: "बादल छाए हैं" };
}

function buildAgriAdvisory(params: {
  temp: number;
  humidity: number;
  windSpeed: number;
  maxTempToday: number;
  minTempToday: number;
  rainProbToday: number;
  rainSumToday: number;
  rainSumNext3Days: number;
}): {
  alerts: WeatherAlert[];
  recommendations: FarmingRecommendation[];
} {
  const alerts: WeatherAlert[] = [];
  const recommendations: FarmingRecommendation[] = [];

  if (params.maxTempToday >= 40) {
    alerts.push({
      id: "heatwave",
      severity: "critical",
      title: "High Heat Stress Alert",
      titleHi: "अत्यधिक गर्मी चेतावनी",
      message: `Daytime peak expected around ${Math.round(params.maxTempToday)}°C. Irrigate during early morning or late evening to reduce evaporation.`,
      messageHi: `अधिकतम तापमान ${Math.round(params.maxTempToday)}°C तक पहुंच सकता है। वाष्पीकरण कम करने के लिए सुबह या शाम को सिंचाई करें।`,
    });
  }

  if (params.minTempToday <= 4) {
    alerts.push({
      id: "frost",
      severity: "critical",
      title: "Cold / Frost Risk Alert",
      titleHi: "पाला और ठंड चेतावनी",
      message: `Minimum temperature may drop to ${Math.round(params.minTempToday)}°C. Light evening irrigation and field smoking help protect tender crops.`,
      messageHi: `न्यूनतम तापमान ${Math.round(params.minTempToday)}°C तक गिर सकता है। फसलों को पाले से बचाने हेतु हल्की सिंचाई करें।`,
    });
  }

  if (params.rainSumToday >= 25 || params.rainProbToday >= 75) {
    alerts.push({
      id: "heavy-rain",
      severity: "warning",
      title: "High Rainfall Probability",
      titleHi: "भारी बारिश की संभावना",
      message: `Rain probability is ${params.rainProbToday}% (${params.rainSumToday.toFixed(1)} mm). Clear field drainage channels and delay fertilizer/pesticide sprays.`,
      messageHi: `बारिश की संभावना ${params.rainProbToday}% (${params.rainSumToday.toFixed(1)} मिमी) है। जल निकासी नालियां साफ रखें और छिड़काव टालें।`,
    });
  }

  if (params.windSpeed >= 18) {
    alerts.push({
      id: "high-wind",
      severity: "warning",
      title: "Strong Wind Advisory",
      titleHi: "तेज हवा की चेतावनी",
      message: `Current wind is ${Math.round(params.windSpeed)} km/h. Avoid foliar pesticide or herbicide spraying to prevent drift loss.`,
      messageHi: `हवा की गति ${Math.round(params.windSpeed)} किमी/घंटा है। बहाव नुकसान से बचने के लिए अभी छिड़काव न करें।`,
    });
  }

  if (params.humidity >= 85 && params.temp >= 18 && params.temp <= 32) {
    alerts.push({
      id: "fungal-risk",
      severity: "info",
      title: "High Humidity Fungal Watch",
      titleHi: "नमी जनित फफूंद निगरानी",
      message: `Humidity at ${params.humidity}% favors foliar blights, rust, and mildew. Inspect lower leaf surfaces closely.`,
      messageHi: `आर्द्रता ${params.humidity}% होने से झुलसा और रतुआ रोग का जोखिम बढ़ सकता है। पत्तियों की निचली सतह की जांच करें।`,
    });
  }

  // Spraying window
  if (params.windSpeed <= 12 && params.rainProbToday < 35) {
    recommendations.push({
      category: "Foliar Spraying",
      categoryHi: "छिड़काव कार्य",
      advice:
        "Calm winds and low rain chance make early morning or late afternoon suitable for foliar nutrient or bio-pesticide spraying.",
      adviceHi:
        "शांत हवा और बारिश की कम संभावना के कारण सुबह या शाम को छिड़काव करना उपयुक्त है।",
      status: "optimal",
    });
  } else {
    recommendations.push({
      category: "Foliar Spraying",
      categoryHi: "छिड़काव कार्य",
      advice:
        "Delay spraying today due to elevated wind speed or rain likelihood to avoid wash-off and chemical drift.",
      adviceHi:
        "तेज हवा या बारिश की संभावना के कारण आज छिड़काव स्थगित रखें।",
      status: "avoid",
    });
  }

  // Irrigation guidance
  if (params.rainSumNext3Days >= 15) {
    recommendations.push({
      category: "Irrigation Planning",
      categoryHi: "सिंचाई योजना",
      advice: `Upcoming 3-day rainfall (~${params.rainSumNext3Days.toFixed(1)} mm) expected. Hold supplemental irrigation unless soil shows acute moisture deficit.`,
      adviceHi: `आगामी 3 दिनों में (~${params.rainSumNext3Days.toFixed(1)} मिमी) वर्षा संभावित है। अतिरिक्त सिंचाई रोककर पानी बचाएं।`,
      status: "caution",
    });
  } else {
    recommendations.push({
      category: "Irrigation Planning",
      categoryHi: "सिंचाई योजना",
      advice:
        "Low rainfall expected over the next 72 hours. Follow crop-stage moisture schedule preferably during cooler morning hours.",
      adviceHi:
        "अगले 72 घंटों में वर्षा की संभावना कम है। फसल अवस्था के अनुसार सुबह के समय सिंचाई करें।",
      status: "optimal",
    });
  }

  // Harvesting / Drying
  if (params.rainProbToday < 25 && params.humidity < 75) {
    recommendations.push({
      category: "Harvest & Grain Drying",
      categoryHi: "कटाई एवं अनाज सुखाना",
      advice:
        "Dry atmospheric window is favorable for harvesting mature crops and sun-drying harvested produce.",
      adviceHi:
        "कम नमी और साफ मौसम पकी फसलों की कटाई और अनाज सुखाने के लिए अनुकूल है।",
      status: "optimal",
    });
  } else {
    recommendations.push({
      category: "Harvest & Grain Drying",
      categoryHi: "कटाई एवं अनाज सुखाना",
      advice:
        "Keep tarpaulins ready for harvested produce and verify moisture levels before bagging.",
      adviceHi:
        "कटी उपज को ढकने के लिए तिरपाल तैयार रखें और भंडारण से पहले नमी जांचें।",
      status: "caution",
    });
  }

  return { alerts, recommendations };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query")?.trim();
    const state = searchParams.get("state")?.trim() || "Madhya Pradesh";
    const district = searchParams.get("district")?.trim() || "Indore";
    const latParam = searchParams.get("lat");
    const lonParam = searchParams.get("lon");

    let lat: number;
    let lon: number;
    let resolvedName = `${district}, ${state}`;

    if (query) {
      const geoUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
      geoUrl.searchParams.set("name", query);
      geoUrl.searchParams.set("count", "3");
      geoUrl.searchParams.set("language", "en");
      geoUrl.searchParams.set("format", "json");

      const geoRes = await fetch(geoUrl.toString(), {
        next: { revalidate: 3600 },
      });
      if (geoRes.ok) {
        const geoJson = (await geoRes.json()) as {
          results?: Array<{
            name: string;
            admin1?: string;
            country?: string;
            latitude: number;
            longitude: number;
          }>;
        };
        const indiaMatch =
          geoJson.results?.find(
            (r) => r.country?.toLowerCase() === "india"
          ) || geoJson.results?.[0];
        if (indiaMatch) {
          lat = indiaMatch.latitude;
          lon = indiaMatch.longitude;
          resolvedName = [indiaMatch.name, indiaMatch.admin1]
            .filter(Boolean)
            .join(", ");
        } else {
          const fallback = findDistrictCoordinates(state, district);
          lat = fallback.lat;
          lon = fallback.lon;
        }
      } else {
        const fallback = findDistrictCoordinates(state, district);
        lat = fallback.lat;
        lon = fallback.lon;
      }
    } else if (
      latParam !== null &&
      lonParam !== null &&
      Number.isFinite(Number(latParam)) &&
      Number.isFinite(Number(lonParam))
    ) {
      lat = Number(latParam);
      lon = Number(lonParam);
    } else {
      const coords = findDistrictCoordinates(state, district);
      lat = coords.lat;
      lon = coords.lon;
    }

    const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
    forecastUrl.searchParams.set("latitude", String(lat));
    forecastUrl.searchParams.set("longitude", String(lon));
    forecastUrl.searchParams.set(
      "current",
      "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m"
    );
    forecastUrl.searchParams.set(
      "hourly",
      "temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,wind_speed_10m,weather_code"
    );
    forecastUrl.searchParams.set(
      "daily",
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max,et0_fao_evapotranspiration"
    );
    forecastUrl.searchParams.set("timezone", "Asia/Kolkata");
    forecastUrl.searchParams.set("forecast_days", "7");

    const wxRes = await fetch(forecastUrl.toString(), {
      next: { revalidate: 900 },
    });

    if (!wxRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to fetch live forecast from Open-Meteo upstream.",
        },
        { status: 502 }
      );
    }

    const wx = await wxRes.json();
    const current = wx.current || {};
    const daily = wx.daily || {};
    const hourly = wx.hourly || {};

    const weatherDesc = describeWeatherCode(Number(current.weather_code ?? 0));

    const days = (daily.time || []).map((dateStr: string, idx: number) => {
      const code = Number(daily.weather_code?.[idx] ?? 0);
      const desc = describeWeatherCode(code);
      return {
        date: dateStr,
        weatherCode: code,
        condition: desc.en,
        conditionHi: desc.hi,
        tempMax: Number(daily.temperature_2m_max?.[idx] ?? 0),
        tempMin: Number(daily.temperature_2m_min?.[idx] ?? 0),
        precipitationSum: Number(daily.precipitation_sum?.[idx] ?? 0),
        precipitationProb: Number(daily.precipitation_probability_max?.[idx] ?? 0),
        windMax: Number(daily.wind_speed_10m_max?.[idx] ?? 0),
        uvMax: Number(daily.uv_index_max?.[idx] ?? 0),
        et0Mm: Number(daily.et0_fao_evapotranspiration?.[idx] ?? 4.2),
      };
    });

    const next24Hours = (hourly.time || [])
      .slice(0, 24)
      .map((timeStr: string, idx: number) => ({
        time: timeStr,
        temp: Number(hourly.temperature_2m?.[idx] ?? 0),
        humidity: Number(hourly.relative_humidity_2m?.[idx] ?? 0),
        rainProb: Number(hourly.precipitation_probability?.[idx] ?? 0),
        rainMm: Number(hourly.precipitation?.[idx] ?? 0),
        windSpeed: Number(hourly.wind_speed_10m?.[idx] ?? 0),
      }));

    const rainSumNext3Days = days
      .slice(0, 3)
      .reduce(
        (sum: number, d: { precipitationSum: number }) =>
          sum + d.precipitationSum,
        0
      );

    const { alerts, recommendations } = buildAgriAdvisory({
      temp: Number(current.temperature_2m ?? 25),
      humidity: Number(current.relative_humidity_2m ?? 50),
      windSpeed: Number(current.wind_speed_10m ?? 5),
      maxTempToday: Number(days[0]?.tempMax ?? current.temperature_2m ?? 30),
      minTempToday: Number(days[0]?.tempMin ?? current.temperature_2m ?? 15),
      rainProbToday: Number(days[0]?.precipitationProb ?? 0),
      rainSumToday: Number(days[0]?.precipitationSum ?? 0),
      rainSumNext3Days,
    });

    return NextResponse.json({
      ok: true,
      source: "Open-Meteo Live Weather API",
      location: {
        name: resolvedName,
        latitude: Number(wx.latitude ?? lat),
        longitude: Number(wx.longitude ?? lon),
      },
      current: {
        time: current.time || new Date().toISOString(),
        temperature: Number(current.temperature_2m ?? 0),
        feelsLike: Number(current.apparent_temperature ?? 0),
        humidity: Number(current.relative_humidity_2m ?? 0),
        precipitation: Number(current.precipitation ?? 0),
        windSpeed: Number(current.wind_speed_10m ?? 0),
        windDirection: Number(current.wind_direction_10m ?? 0),
        pressure: Number(current.surface_pressure ?? 0),
        cloudCover: Number(current.cloud_cover ?? 0),
        weatherCode: Number(current.weather_code ?? 0),
        condition: weatherDesc.en,
        conditionHi: weatherDesc.hi,
      },
      daily: days,
      hourly: next24Hours,
      alerts,
      recommendations,
    });
  } catch (err) {
    console.error("Weather API error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error retrieving live weather data." },
      { status: 500 }
    );
  }
}
