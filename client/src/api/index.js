import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
});

export const fetchWeather = (city) => api.get(`/weather?city=${city}`);
export const fetchMandiPrices = (state, district) => api.get(`/mandi?state=${state}&district=${district}`);
export const fetchPosts = () => api.get('/community');
export const createPost = (data) => api.post('/community', data);
export const askAI = (prompt) => api.post('/ai/chat', { prompt });
export const detectDisease = (imageUrl) => api.post('/ai/detect', { imageUrl });

export default api;
