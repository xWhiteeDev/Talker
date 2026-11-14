import { createContext, useState } from 'react';
import type { Notification } from './types';

export const notificationContext = createContext<Notification | null>(null);

export function NotificationProvider({ children }: React.PropsWithChildren) {
  const [message, setMessage] = useState<string>();
  const createNotification = (props: Notification) => {
    
  };
}
