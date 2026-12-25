import { io } from 'socket.io-client';

const baseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/api\/?$/, '');

export const createSocket = (token) =>
  io(baseUrl, {
    auth: { token },
    autoConnect: Boolean(token),
    transports: ['websocket', 'polling'],
  });