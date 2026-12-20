import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

const isHttpOrigin =
  typeof window !== 'undefined' &&
  (window.location.protocol === 'https:' ||
    window.location.protocol === 'http:');

if (isHttpOrigin && 'serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onRegisterError() {
      // Fail gracefully in restricted preview/iframe contexts without blocking the app
    },
  });
}

createRoot(document.getElementById('root')!).render(<App />);
