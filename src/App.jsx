import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    if (isOn) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [isOn]);

  return (
    <div className="container">
      <div 
        className={`toggle-switch ${isOn ? 'on' : 'off'}`} 
        onClick={() => setIsOn(!isOn)}
      >
        <div className="knob">
          <span>{isOn ? 'ON' : 'OFF'}</span>
        </div>
      </div>
    </div>
  )
}

export default App
