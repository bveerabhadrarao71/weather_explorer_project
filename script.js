const apiKey = "e8ec1598613960bb8921b1577cdb8965"; // 👉 Replace with your OpenWeatherMap API key

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultBox = document.getElementById("weatherResult");

  if (!city) {
    resultBox.innerHTML = "<p>Please enter a city name!</p>";
    return;
  }

  try {
    const response = await fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`
);


    if (!response.ok) {
      resultBox.innerHTML = "<p>City not found. Try again!</p>";
      return;
    }

    const data = await response.json();
    const { name, main, weather, sys } = data;

    resultBox.innerHTML = `
      <h2>${name}, ${sys.country}</h2>
      <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="Weather icon">
      <p><strong>${weather[0].description}</strong></p>
      <p>🌡️ Temp: ${main.temp}°C</p>
      <p>💧 Humidity: ${main.humidity}%</p>
      <p>🌬️ Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    resultBox.innerHTML = "<p>Something went wrong. Please try again!</p>";
    console.error(error);
  }
}