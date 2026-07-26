// Replace this with your OpenWeather API Key
const apiKey = "e7be9cfb19031a35f0ea7dc4481e6c73";

// Get HTML Elements
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

const cityName = document.getElementById("cityName");
const weatherType = document.getElementById("weatherType");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
const weatherIcon = document.getElementById("weatherIcon");
const error = document.getElementById("error");

// Search Button Click
searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city !== ""){

        getWeather(city);

    }

});

// Press Enter to Search
cityInput.addEventListener("keypress", (event)=>{

    if(event.key === "Enter"){

        searchBtn.click();

    }

});

// Fetch Weather Data
async function getWeather(city){

    error.textContent = "";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try{

        const response = await fetch(url);

        if(!response.ok){

            throw new Error("City not found");

        }

        const data = await response.json();

        displayWeather(data);

    }

    catch(err){

        error.textContent = err.message;

        cityName.textContent = "--";
        weatherType.textContent = "--";
        temperature.textContent = "--";
        humidity.textContent = "--";
        wind.textContent = "--";
        feelsLike.textContent = "--";
        weatherIcon.src = "";

    }

}

// Display Weather
function displayWeather(data){

    cityName.textContent =
        data.name + ", " + data.sys.country;

    weatherType.textContent =
        data.weather[0].description;

    temperature.textContent =
        data.main.temp;

    humidity.textContent =
        data.main.humidity;

    wind.textContent =
        data.wind.speed;

    feelsLike.textContent =
        data.main.feels_like;

    weatherIcon.src =
        "https://openweathermap.org/img/wn/"
        + data.weather[0].icon
        + "@2x.png";

}