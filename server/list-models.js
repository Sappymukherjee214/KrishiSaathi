const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
require('dotenv').config();

const main = async () => {
    const key = process.env.GEMINI_API_KEY;
    if (!key) { fs.writeFileSync('models-list.txt', "No API key"); return; }

    // Using a simple fetch directly since SDK listing is sometimes tricky depending on version
    // But let's try a standard approach.
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
        const data = await response.json();
        fs.writeFileSync('models-list.txt', JSON.stringify(data, null, 2));
    } catch (e) {
        fs.writeFileSync('models-list.txt', `FETCH ERROR: ${e.message}`);
    }
    process.exit(0);
};

main();
