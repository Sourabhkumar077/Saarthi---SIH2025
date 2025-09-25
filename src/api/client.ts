// src/api/client.ts
import axios from 'axios';

// IMPORTANT: If you are testing on a physical Android device,
// you MUST replace '127.0.0.1' with your computer's local IP address.
// (e.g., 'http://192.168.1.10:8000/api')
const API_BASE_URL = 'http://192.168.43.158:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export default apiClient;