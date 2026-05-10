import React, { useState, useEffect } from 'react';
import AddNotes from './components/AddNotes';
import GetNotes from './components/GetNotes';
import './index.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Handle note addition and trigger list refresh
  const handleNoteAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  // Monitor network status for offline indication
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Offline Notes App</h1>
        {isOffline && <div className="offline-badge">You are offline</div>}
      </header>
      
      <main className="app-content">
        <section className="add-section">
          <AddNotes onNoteAdded={handleNoteAdded} />
        </section>
        
        <section className="list-section">
          <GetNotes refreshTrigger={refreshTrigger} />
        </section>
      </main>
      
      <footer className="app-footer">
        <p>Built with React, Vite, and IndexedDB</p>
      </footer>
    </div>
  );
}

export default App;
