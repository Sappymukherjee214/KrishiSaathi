const { getWeatherData } = require('../services/weatherService');

exports.getWeather = async (req, res) => {
    try {
        const { city } = req.query;
        if (!city) return res.status(400).json({ error: "City is required" });
        const data = await getWeatherData(city);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
