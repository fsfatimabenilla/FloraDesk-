export async function fetchJson(url) {
  const response = await fetch(url);


  if (!response.ok) {
    throw new Error(`HTTP_ERROR:${response.status}`);
  }

  return await response.json();
}


export async function getCityCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&countryCode=MA`;

  const data = await fetchJson(url);
  if (!data.results || data.results.length === 0) {
    throw new Error("CITY_NOT_FOUND");
  }
  return data.results[0];
}


export async function getWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;

  const data = await fetchJson(url);

  if (!data.current) {
    throw new Error("NO_WEATHER_DATA");
  }

  return data.current;
}