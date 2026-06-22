const apiKey = "YOUR_API_KEY";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city) {
        getWeather(city);
    }
});

async function getWeather(city) {

    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");
    errorBox.textContent = "";

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (error) {

        errorBox.textContent =
            `Error: ${error.message}`;

    } finally {

        loading.classList.add("hidden");
    }
}

function displayWeather(data) {

    /*
        Example JSON Structure

        {
            "name":"London",
            "main":{
                "temp":18,
                "humidity":65
            },
            "wind":{
                "speed":5.2
            },
            "weather":[
                {
                    "description":"broken clouds"
                }
            ]
        }
    */

    document.getElementById("cityName").textContent =
        data.name;

    document.getElementById("temperature").textContent =
        `🌡 Temperature: ${data.main.temp} °C`;

    document.getElementById("humidity").textContent =
        `💧 Humidity: ${data.main.humidity}%`;

    document.getElementById("wind").textContent =
        `🌬 Wind Speed: ${data.wind.speed} m/s`;

    document.getElementById("condition").textContent =
        `☁ Condition: ${data.weather[0].description}`;

    weatherCard.classList.remove("hidden");
}