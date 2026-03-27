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
     const check = isOn ? 'on' : 'off';
  return (
    <div className="container">
      <div 
        className={`toggle-switch ${check}`} 
        onClick={() => setIsOn(!isOn)}
      >
        <div className="knob">
          <span>{check}</span>
        </div>
      </div>
    </div>
  )
}

export default App
