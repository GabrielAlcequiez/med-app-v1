import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { HelpModal } from './HelpModal.tsx';
import type { Notification } from '../App';

type LayoutProps = {
  children: ReactNode;
  notifications: Notification[];
  onMarkAsRead: () => void;
};

export const Layout = ({ children, notifications, onMarkAsRead }: LayoutProps) => {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="app-wrapper">
      <header className="top-header">
        <div className="header-title">
          <h1>Med-Reminder</h1>
          <p>Tu asistente diario</p>
        </div>
        <div 
          className="notification-section" 
          title="Notificaciones" 
          ref={notifRef}
          onClick={() => {
            setShowNotifications(!showNotifications);
            if (unreadCount > 0 && !showNotifications) {
              onMarkAsRead();
            }
          }}
        >
          <svg className="notification-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          {unreadCount > 0 && (
            <span className="notification-badge">{unreadCount}</span>
          )}

          {showNotifications && (
            <div className="notification-dropdown fade-in">
              <div className="notification-header">Notificaciones</div>
              <div className="notification-list">
                {notifications.length === 0 ? (
                  <div className="notification-empty">No tienes notificaciones</div>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} className="notification-item">
                      {n.text}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>

      <footer className="app-footer">
        <p>¿Tienes dudas? <button className="help-link-btn" onClick={() => setIsHelpOpen(true)}>Ayuda</button></p>
      </footer>

      {isHelpOpen && <HelpModal onClose={() => setIsHelpOpen(false)} />}
    </div>
  );
};
