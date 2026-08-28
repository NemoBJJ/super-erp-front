import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import * as serviceWorkerRegistration from './service-worker-registration'; // 👈 Importa o Service Worker

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

// 🔥 HABILITA O SERVICE WORKER APENAS EM PRODUÇÃO
if (process.env.NODE_ENV === 'production') {
  serviceWorkerRegistration.register();
  console.log('🚀 Service Worker registrado em produção');
} else {
  console.log('🔧 Modo desenvolvimento - Service Worker desabilitado');
}