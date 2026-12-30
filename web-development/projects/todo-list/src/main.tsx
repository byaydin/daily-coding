// React
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Application
import App from './App';

// Styles
import '@styles/reset.css';
import '@styles/variables.css';
import '@styles/global.css';

// Render
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
