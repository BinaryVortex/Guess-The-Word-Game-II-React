import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  // (optional, default styles)
import App from './App'; // Or directly GuessWord if you want

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);