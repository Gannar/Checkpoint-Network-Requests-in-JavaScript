const apiKey = "e57cce28b2ae3e472988ac21e235b640";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const locationEl = document.querySelector(".location");
const tempEl = document.querySelector(".temp");
const descEl = document.querySelector(".desc");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) return alert("Please enter a city name");

  fetchWeather(city);
});

async function fetchWeather(city) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();

    const temp = data.main.temp;
    const description = data.weather[0].description;
    const location = `${data.name}, ${data.sys.country}`;

    locationEl.textContent = location;
    tempEl.textContent = `${temp}°C`;
    descEl.textContent = description;

  } catch (error) {
    locationEl.textContent = "";
    tempEl.textContent = "";
    descEl.textContent = "❌ Could not fetch weather data";
    console.error(error);
  }
}
