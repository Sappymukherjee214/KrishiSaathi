const axios = require('axios');

const getWeatherData = async (city) => {
    const API_KEY = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Weather API Error:", error.message);
        // Fallback for demo
        return {
            name: city,
            main: { temp: 28, humidity: 65 },
            weather: [{ description: "sunny" }]
        };
    }
};

module.exports = { getWeatherData };
