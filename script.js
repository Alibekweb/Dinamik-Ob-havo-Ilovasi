const apiKey = "863242cfb2b1d357e6093d9a4df19a4b"; // Namuna kalit
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const weatherIcon = document.querySelector("#weatherIcon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather-info").style.display = "none";
    } else {
        var data = await response.json();

        document.querySelector("#city").innerHTML = data.name;
        document.querySelector("#temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
        document.querySelector("#wind").innerHTML = data.wind.speed + " km/soat";

        // Ob-havo holatiga qarab rasm o'zgarishi
        if(data.weather[0].main == "Clouds") weatherIcon.src = "https://openweathermap.org/img/wn/03d@2x.png";
        else if(data.weather[0].main == "Clear") weatherIcon.src = "https://openweathermap.org/img/wn/01d@2x.png";
        else if(data.weather[0].main == "Rain") weatherIcon.src = "https://openweathermap.org/img/wn/10d@2x.png";
        else if(data.weather[0].main == "Drizzle") weatherIcon.src = "https://openweathermap.org/img/wn/09d@2x.png";
        else if(data.weather[0].main == "Mist") weatherIcon.src = "https://openweathermap.org/img/wn/50d@2x.png";

        document.querySelector(".weather-info").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(cityInput.value);
});

// Enter tugmasini bosganda ham ishlashi uchun
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkWeather(cityInput.value);
});