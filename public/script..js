const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");
const yearSpan = document.getElementById("year");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const updatedAt = document.getElementById("updatedAt");

yearSpan.textContent = new Date().getFullYear();

getWeatherBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  if (!city) {
    showError("Please enter a city name.");
    return;
  }

  try {
    const response = await fetch(`/weather/${city}`);
    const data = await response.json();

    if (data.error) throw new Error(data.error);

    updateWeatherUI(data);
  } catch (err) {
    showError("City not found or invalid input.");
  }
});

function updateWeatherUI(data) {
  errorMsg.classList.add("hidden");
  weatherCard.classList.remove("hidden");

  cityName.textContent = data.city;
  temperature.textContent = `🌡️ ${data.temperature}°C`;
  condition.textContent = `Condition: ${data.condition}`;
  humidity.textContent = `💧 Humidity: ${data.humidity}%`;
  wind.textContent = `🌬️ Wind: ${data.wind} m/s`;
  weatherIcon.src = data.icon;
  updatedAt.textContent = `Last Updated: ${data.updatedAt}`;

  // Change background color dynamically
  changeBackground(data.condition);
}

function showError(message) {
  errorMsg.textContent = `❌ ${message}`;
  errorMsg.classList.remove("hidden");
  weatherCard.classList.add("hidden");
}

function changeBackground(condition) {
  const body = document.body;
  const lower = condition.toLowerCase();

  if (lower.includes("clear")) body.style.background = "linear-gradient(to bottom, #00c6ff, #0072ff)";
  else if (lower.includes("cloud")) body.style.background = "linear-gradient(to bottom, #757f9a, #d7dde8)";
  else if (lower.includes("rain")) body.style.background = "linear-gradient(to bottom, #667db6, #0082c8, #0082c8, #667db6)";
  else if (lower.includes("snow")) body.style.background = "linear-gradient(to bottom, #83a4d4, #b6fbff)";
  else body.style.background = "linear-gradient(to bottom, #4facfe, #00f2fe)";
}
