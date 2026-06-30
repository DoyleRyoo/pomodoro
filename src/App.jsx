import React from 'react';
import { TimerProvider } from './stores/TimerContext';
import AppShell from './components/AppShell';
import TimerPage from './pages/TimerPage';

function App() {
  return (
    <TimerProvider>
      <AppShell>
        {/* Render main page containing all widgets */}
        <TimerPage />
      </AppShell>
    </TimerProvider>
  );
}

export default App;
