const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
require('dotenv').config();

const modelList = ["gemini-pro", "gemini-1.5-flash", "gemini-1.5-pro", "gemini-2.0-flash-exp"];

const main = async () => {
    const key = process.env.GEMINI_API_KEY;
    if (!key) { fs.writeFileSync('debug-results.txt', "Missing key"); return; }

    const genAI = new GoogleGenerativeAI(key);
    let results = "--- AI MODEL REPORT CARD ---\n\n";

    for (const name of modelList) {
        try {
            const m = genAI.getGenerativeModel({ model: name });
            const res = await m.generateContent("ping");
            results += `✅ [${name}]: READY TO USE\n`;
        } catch (e) {
            results += `❌ [${name}]: FAILURE (${e.message})\n`;
        }
    }
    fs.writeFileSync('debug-results.txt', results);
    process.exit(0);
};

main();
