import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '../src/entrypoints/app/App';
import '../src/styles/tokens.css';
import '../src/styles/responsive.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
