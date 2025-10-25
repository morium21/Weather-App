const apiKey = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key

// Function to fetch weather data based on city
async function getWeather() {
    const city = document.getElementById('city').value;
    const weatherInfo = document.getElementById('weather-info');
    
    if (!city) {
        alert("Please enter a city name!");
        return;
    }

    // Fetch weather data from OpenWeatherMap API
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found!");
            return;
        }

        // Extract necessary data
        const temperature = data.main.temp;
        const description = data.weather[0].description;
        const humidity = data.main.humidity;
        const windSpeed = data.wind.speed;
        const cityName = data.name;

        // Display weather data
        document.getElementById('city-name').textContent = cityName;
        document.getElementById('temperature').textContent = `Temperature: ${temperature}°C`;
        document.getElementById('description').textContent = `Description: ${description}`;
        document.getElementById('humidity').textContent = `Humidity: ${humidity}%`;
        document.getElementById('wind-speed').textContent = `Wind Speed: ${windSpeed} m/s`;

    } catch (error) {
        console.error("Error fetching weather data:", error);
        alert("There was an error fetching the weather data.");
    }
}