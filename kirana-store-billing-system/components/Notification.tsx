import React, { useEffect } from 'react';
import CheckCircleIcon from './icons/CheckCircleIcon';

interface NotificationProps {
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // Auto-close after 3 seconds

    return () => {
      clearTimeout(timer);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed top-20 right-6 bg-green-500 text-white py-3 px-5 rounded-lg shadow-xl flex items-center gap-3 animate-fade-in-down z-50"
      role="alert"
    >
      <CheckCircleIcon className="w-6 h-6" />
      <span className="font-semibold">{message}</span>
    </div>
  );
};

export default Notification;
