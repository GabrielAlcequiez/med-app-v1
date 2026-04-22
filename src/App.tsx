import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { Layout } from './components/Layout';

export type Notification = {
  id: string;
  text: string;
  read: boolean;
};

function App() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "demo-notif-1",
      text: "¡Bienvenido a Med-Reminder! Recuerda marcar tus medicamentos como tomados pulsando el ✔️ cuando sea la hora.",
      read: false
    },
    {
      id: "demo-notif-2",
      text: "Si tienes alguna duda sobre el uso de la aplicación, presiona 'Ayuda' al final de la página.",
      read: false
    }
  ]);

  const addNotification = (text: string) => {
    setNotifications(prev => [{ id: crypto.randomUUID(), text, read: false }, ...prev]);
  };

  const markAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <Layout notifications={notifications} onMarkAsRead={markAsRead}>
      <Dashboard onAddNotification={addNotification} />
    </Layout>
  );
}

export default App;
