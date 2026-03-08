const axios = require('axios');

const getMandiPrices = async (state, district) => {
    // Government Data Portal API (e.g., data.gov.in)
    // Example URL - might need adjustment based on specific API
    const API_KEY = process.env.MANDI_API_KEY;
    const url = `https://api.data.gov.in/resource/9ef2731d-91f4-4594-bd30-2296d696d294?api-key=${API_KEY}&format=json&filters[state]=${state}&filters[district]=${district}`;

    try {
        const response = await axios.get(url);
        return response.data.records;
    } catch (error) {
        console.error("Mandi API Error:", error.message);
        // Fallback for demo
        return [
            { commodity: "Wheat", market: "Chandigarh", modal_price: 2125, arrival_date: "08/03/2026" },
            { commodity: "Rice", market: "Chandigarh", modal_price: 3400, arrival_date: "08/03/2026" }
        ];
    }
};

module.exports = { getMandiPrices };
