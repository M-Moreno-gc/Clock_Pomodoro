import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './css/App.css'
import Timer from './hooks/Timer.jsx'
import Pomodoro from './hooks/Pomodoro.jsx'

function rawr() {
  const [AreTimers, SetTimers] = useState([]);

  const addDiv = () => {
    SetTimers([...AreTimers, <div key={AreTimers.length}> <Timer/> </div>]);
  }; 

  return (
    <div>
      <button className='ButtonTimers' onClick={addDiv}> + </button>
      <br />
      <div>
          {AreTimers.map((div, index) => (
            <React.Fragment key={index}>{div}</React.Fragment>
          ))}
      </div>
    </div>
  );
  }

function rawr2() {
  const [PomTimer, SetPom] = useState([]);

  const addDiv = () => {
    SetPom([...PomTimer, <div key={PomTimer.length}> <Pomodoro/> </div>]);
  }; 

  const clear = () =>{
    SetPom([]);
  };

  return (
    <div>
      <button className='ButtonPomodore' onClick={addDiv}> + </button>
      <br />
      <div>
          {PomTimer.map((div, index) => (
            <React.Fragment key={index}>{div}</React.Fragment>
          ))}
      </div>
    </div>
  );
}


function App() {
  
  
  
  return (
      
    <div className='Timerbox'>
      <div>
        CRONOMETRO
        {rawr()}     
      </div>
      <div>
        other
        <br />
        {rawr2()}
      </div>
      clear
      <button>c</button>
      </div>
        

  );
}

export default App
