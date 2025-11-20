import axios from 'axios';

import Constants from "expo-constants";
const apiKey =
  Constants.expoConfig?.extra?.EXPO_URL ||
  Constants.manifest?.extra?.EXPO_URL ||
  Constants.manifest2.extra?.EXPO_URL;

const api = axios.create({
  baseURL: apiKey,
});

api.interceptors.request.use((config) => {
  console.log("🚀 Axios Request:", config.method?.toUpperCase(), config.baseURL + config.url);
  return config;
});

export default api;