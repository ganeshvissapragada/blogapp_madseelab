import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Performance measurement
const perfMark = performance.mark?.('app-start');

// Get the root element
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

// Create and render the app
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Measure performance
if (perfMark && performance.measure) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      performance.measure('app-render', 'app-start');
      const measure = performance.getEntriesByName('app-render')[0];
      console.log(`App render time: ${measure.duration.toFixed(2)}ms`);
    }, 0);
  });
}
