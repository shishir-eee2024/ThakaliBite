import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

export function useSocket(user, onOrderUpdate, onNewOrder) {
  const handlersRef = useRef({ onOrderUpdate, onNewOrder });
  handlersRef.current = { onOrderUpdate, onNewOrder };

  useEffect(() => {
    if (!user) return;

    const socket = io('http://localhost:5000', { transports: ['websocket', 'polling'] });

    socket.on('connect', () => {
      if (user.role === 'admin') {
        socket.emit('join_room', 'admin');
        socket.on('new_order', (order) => handlersRef.current.onNewOrder?.(order));
      } else {
        socket.emit('join_room', `user_${user.id}`);
      }
    });

    socket.on('order_update', (order) => handlersRef.current.onOrderUpdate?.(order));

    return () => socket.disconnect();
  }, [user?.id]);
}
