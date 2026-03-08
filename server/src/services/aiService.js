const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const getFarmingAdvice = async (prompt) => {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) throw new Error("GEMINI_API_KEY is missing in server/.env");

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const systemPrompt = "You are 'KrishiSaathi AI', a wise and multilingual agricultural expert. ALWAYS identify the language of the farmer's query and respond accurately in that EXACT same language. Provide practical, culturally-aware farming advice.";

        console.log(`[AI SERVICE] Sending prompt to gemini-2.5-flash: "${prompt.substring(0, 50)}..."`);

        const result = await model.generateContent(`${systemPrompt}\n\nFarmer Query: ${prompt}`);
        const response = await result.response;
        const textResponse = response.text();

        console.log(`[AI SERVICE] Response received (${textResponse.length} chars)`);
        return textResponse;
    } catch (error) {
        console.error("Gemini AI Full Error:", error);
        throw new Error(`AI Service Error [Gemini API]: ${error.message}`);
    }
};

const detectDisease = async (imageUrl) => {
    // Demo version: Simulate AI detection
    // In a real scenario, you'd send the image to Gemini Vision
    return {
        disease: "Tomato Late Blight",
        confidence: 0.92,
        remedy: "Apply fungicides containing copper or chlorothalonil. Remove affected leaves.",
        prevention: "Avoid overhead watering and ensure proper spacing for ventilation."
    };
};

module.exports = { getFarmingAdvice, detectDisease };
