import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000') + '/auth';
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
    baseURL: API_URL,
});

export const login = async (email: string, password: string) => {
    const response = await api.post('/login', { email, password });
    return response.data;
};

export const register = async (email: string, password: string, fullName: string) => {
    const response = await api.post('/register', { email, password, fullName });
    return response.data;
};

export default api;
