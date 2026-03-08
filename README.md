# 🌾 KrishiSaathi - Full Stack Farmer Intelligence Platform

Built for excellence. Empovering Indian agriculture with AI and real-time data.

## 🚀 Quick Start (Hackathon Mentor Mode)

### 1. Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Add your MONGODB_URI, GEMINI_API_KEY, WEATHER_API_KEY to .env
npm start
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```

## 🛠 Tech Stack
- **Frontend**: React, Tailwind CSS, Vite, Lucide React, Framer Motion
- **Backend**: Node.js, Express, Mongoose
- **AI**: Gemini AI (Google Generative AI)
- **Data**: OpenWeather API, Data.gov.in (Mandi Prices)

## 📁 Key Features
- **AI Crop Expert**: Multi-turn chat for farming advice.
- **Mandi Market**: Real-time commodity prices from Gov databases.
- **Crop Intelligence**: Comprehensive library for crop varieties.
- **Community Forum**: Interaction hub for farmers.
- **Weather Insights**: Location-based weather forecasting.

## 🌐 Deployment
- **Backend**: Deploy to [Render](https://render.com)
  - Connect GitHub repo
  - Build command: `npm install`
  - Start command: `node src/app.js`
  - Root directory: `server`
- **Frontend**: Deploy to [Vercel](https://vercel.com)
  - Connect GitHub repo
  - Framework: Vite
  - Build command: `npm run build`
  - Root directory: `client`
  - **Important**: Add `VITE_API_URL` environment variable pointing to your Render backend.

## 💡 Hackathon Demo Tips
1. **The "Wow" Factor**: Always show the AI Chatbot first. It's interactive and visually impressive.
2. **Pre-seed Data**: Use the fallback data provided in services if APIs hit rate limits.
3. **Empty States**: We've added beautiful empty states for community posts and mandi prices.
4. **Speed**: Ensure `.env` is correctly set up so the "Consulting database..." loader isn't stuck.

---
*Created with ❤️ for KrishiSaathi Team.*
