import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { SessionProvider } from './context/SessionProvider';
import { LabProvider } from './context/LabProvider';
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
            <LabProvider>
                    <SessionProvider>
                        <App />
                    </SessionProvider>
            </LabProvider>
      </BrowserRouter>
  </StrictMode>,
)