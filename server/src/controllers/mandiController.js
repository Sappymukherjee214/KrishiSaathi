const { getMandiPrices } = require('../services/mandiService');

exports.getMandiData = async (req, res) => {
    try {
        const { state, district } = req.query;
        const prices = await getMandiPrices(state || 'Haryana', district || 'Gurgaon');
        res.json(prices);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
