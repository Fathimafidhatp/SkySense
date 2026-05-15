const apiKey = 'caac5487b37b7fdd9e6ad06265700305'; // Your API key

const cityInput = document.getElementById('cityInput');
const getWeatherButton = document.getElementById('getWeather');
const cityName = document.getElementById('cityName');
const weatherCondition = document.getElementById('weatherCondition');
const temperature = document.getElementById('temperature'); // Fix spelling in HTML too

getWeatherButton.addEventListener('click', () => {
    const city = cityInput.value.trim();

    if (city) {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("City not found");
                }
                return response.json();
            })
            .then(data => {
                const weather = data.weather[0].main;
                const temp = data.main.temp;

                cityName.innerText = `City: ${data.name}`;
                weatherCondition.innerText = `Condition: ${weather}`;
                temperature.innerText = `Temperature: ${temp}°C`;
            })
            .catch(error => {
                cityName.innerText = "Error: City not found!";
                weatherCondition.innerText = "";
                temperature.innerText = "";
                console.error("Error fetching weather data:", error);
            });
    } else {
        alert("Please enter a city name.");
    }
});
