import React from 'react';
import ScribbleBoard from './components/ScribbleBoard';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🎨 ScribbleBoard</h1>
        <p>Real-time collaborative drawing with AI cleanup</p>
      </header>
      <main>
        <ScribbleBoard roomId="default-room" />
      </main>
    </div>
  );
}

export default App;