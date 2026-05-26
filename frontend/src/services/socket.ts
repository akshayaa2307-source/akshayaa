import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/useAuthStore';
import { useChatStore } from '../store/useChatStore';

let socket: Socket | null = null;

export const getSocket = (): Socket | null => {
  if (socket) return socket;

  const token = useAuthStore.getState().accessToken;
  if (!token) return null;

  socket = io('/', {
    auth: { token },
    transports: ['websocket'],
  });

  socket.on('connect', () => {
    console.log('⚡ Real-time Websocket connection active.');
  });

  socket.on('typing:status', (data: { conversationId: string; name: string; isTyping: boolean }) => {
    useChatStore.getState().setTypingStatus(data.conversationId, data.name, data.isTyping);
  });

  socket.on('disconnect', () => {
    console.log('⚡ Socket disconnected. Retrying...');
  });

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
