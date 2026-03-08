const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const testUniversalMultilingualAI = async () => {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'your_actual_key_here' || apiKey === 'your_gemini_api_key') {
        console.log("❌ Error: Valid GEMINI_API_KEY is not set in the .env file.");
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const systemPrompt = "You are 'KrishiSaathi AI', a wise and multilingual agricultural expert. ALWAYS identify the language of the farmer's query and respond accurately in that EXACT same language (e.g., Hindi, English, Punjabi, Marathi, Telugu, Tamil, Bengali, Kannada, Malayalam, Gujarati, etc.). Provide practical, culturally-aware farming advice.";

    const testQueries = [
        { lang: "English", query: "Best season for Cotton?" },
        { lang: "Hindi", query: "मिर्च की फसल को कीड़ों से कैसे बचाएं?" },
        { lang: "Punjabi", query: "ਝੋਨੇ ਦੀ ਸਿੱਧੀ ਬਿਜਾਈ ਦੇ ਫਾਇਦੇ ਕੀ ਹਨ?" },
        { lang: "Marathi", query: "कांदा साठवणुकीसाठी काही उपाय सुचवा." },
        { lang: "Telugu", query: "వరి పంటలో తెగుళ్ళ నివారణ ఎలా?" },
        { lang: "Tamil", query: "நெல் பயிரில் பூச்சி மேலாண்மை செய்வது எப்படி?" },
        { lang: "Bengali", query: "আলু চাষের জন্য কোন সার সবচেয়ে ভালো?" },
        { lang: "Gujarati", query: "કપાસની ખેતીમાં કઈ વાતનું ધ્યાન રાખવું?" },
        { lang: "Kannada", query: "ರಾಗಿ ಬೆಳೆಗೆ ಉತ್ತಮವಾದ ಗೊಬ್ಬರ ಯಾವುದು?" },
        { lang: "Malayalam", query: "കുരുമുളക് കൃഷിയിലെ രോഗബാധ എങ്ങനെ തടയാം?" }
    ];

    console.log("🌏 Starting Universal Multilingual Test Suite for KrishiSaathi AI...\n");

    for (const item of testQueries) {
        console.log(`📡 Testing [${item.lang}]...`);
        try {
            const result = await model.generateContent(`${systemPrompt}\n\nFarmer Query: ${item.query}`);
            const response = await result.response;
            console.log(`✅ [${item.lang}] Response Snippet: ${response.text().substring(0, 100)}...\n`);
        } catch (error) {
            console.error(`❌ Failed [${item.lang}]:`, error.message);
        }
    }
    console.log("🚀 All major Indian languages tested for KrishiSaathi AI responsiveness.");
};

testUniversalMultilingualAI();
