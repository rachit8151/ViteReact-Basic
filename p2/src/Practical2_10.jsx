<title>10.Fetch mock weather data (e.g., city & temperature) using useEffect and display it when the page loads. Refresh the data every 10 seconds to simulate live updates.</title>
import { useState, useEffect } from 'react';
const Practical2_10 = () => {
    const [weather, setWeather] = useState({ city: "", temperature: null });

    useEffect(() => {
        const fetchWeatherData = () => {
            const mockData = {
                city: "New York",
                temperature: Math.floor(Math.random() * 30) + 1
            };
            setWeather(mockData);
        };
        fetchWeatherData();
        const intervalId = setInterval(fetchWeatherData, 10000);
    }, []);

    return (
        <div>
            <h2>Weather App</h2>
            {weather && (
                <div>
                    <p>City: {weather.city}</p>
                    <p>Temperature: {weather.temperature}°C</p>
                </div>
            )}
        </div>
    );
}
export default Practical2_10;