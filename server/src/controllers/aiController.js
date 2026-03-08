const { getFarmingAdvice, detectDisease } = require('../services/aiService');

exports.getAIResponse = async (req, res) => {
    try {
        const { prompt } = req.body;
        if (!prompt) return res.status(400).json({ error: "Prompt is required" });
        const advice = await getFarmingAdvice(prompt);
        res.json({ advice });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.detectCropDisease = async (req, res) => {
    try {
        const { imageUrl } = req.body; // In real use, this would be from multer/cloudinary
        const detection = await detectDisease(imageUrl);
        res.json(detection);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
