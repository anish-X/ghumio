import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { SessionProvider } from './context/SessionContext';
import { BookingsProvider } from './context/BookingsContext';
import { WishlistProvider } from './context/WishlistContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <SessionProvider>
          <BookingsProvider>
            <WishlistProvider>
              <App />
            </WishlistProvider>
          </BookingsProvider>
        </SessionProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
