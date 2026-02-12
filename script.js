const apiKey = "b45eb84ae07d455490330152261202";

const cityInput = document.getElementById("cityInput");
const suggestionsBox = document.getElementById("suggestions");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");
const weatherIcon = document.getElementById("weatherIcon");

/* Auto Suggest City */
cityInput.addEventListener("input", async () => {
  const query = cityInput.value;
  if (query.length < 2) {
    suggestionsBox.innerHTML = "";
    return;
  }

  const url = `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${query}`;
  const response = await fetch(url);
  const data = await response.json();

  suggestionsBox.innerHTML = "";

  data.forEach(city => {
    const div = document.createElement("div");
    div.textContent = `${city.name}, ${city.country}`;
    div.onclick = () => {
      cityInput.value = city.name;
      suggestionsBox.innerHTML = "";
      getWeather(city.name);
    };
    suggestionsBox.appendChild(div);
  });
});

/* Fetch Weather */
async function getWeather(city) {
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;
  const response = await fetch(url);
  const data = await response.json();

  cityName.textContent = `${data.location.name}, ${data.location.country}`;
  temperature.textContent = data.current.temp_c;
  humidity.textContent = data.current.humidity;
  wind.textContent = data.current.wind_kph;
  condition.textContent = data.current.condition.text;
  weatherIcon.src = data.current.condition.icon;

  changeBackground(data.current.is_day);
}

/* Background change based on time */
function changeBackground(isDay) {
  const bg = document.querySelector(".background");

  if (isDay === 1) {
    bg.style.background = "linear-gradient(-45deg, #00c6ff, #0072ff, #f7971e, #ffd200)";
  } else {
    bg.style.background = "linear-gradient(-45deg, #0f2027, #203a43, #2c5364, #000428)";
  }
}
