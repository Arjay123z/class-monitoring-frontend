import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { SessionProvider } from './context/SessionProvider';
import { LabProvider } from './context/LabProvider';
import { RulesProvider } from './context/RulesProvider'
import { ConflictProvider } from './context/ConflictProvider'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
            <LabProvider>
                <ConflictProvider>
                    <RulesProvider>
                        <SessionProvider>
                            <App />
                        </SessionProvider>
                    </RulesProvider>
                </ConflictProvider>
            </LabProvider>
      </BrowserRouter>
  </StrictMode>,
)