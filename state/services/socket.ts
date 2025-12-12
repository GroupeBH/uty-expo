import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL ?? process.env.EXPO_PUBLIC_API_URL;

export function getSocketInstance() {
  if (!SOCKET_URL) return null;
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ['websocket'],
      autoConnect: false,
    });
  }
  return socket;
}

export function connectSocket() {
  const instance = getSocketInstance();
  if (instance && !instance.connected) {
    instance.connect();
  }
  return instance;
}

export function disconnectSocket() {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
}

export function subscribeTo<T>(event: string, handler: (payload: T) => void) {
  const instance = connectSocket();
  instance?.on(event, handler);
  return () => {
    instance?.off(event, handler);
  };
}

