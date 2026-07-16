import React, {useState, useEffect, useRef} from "react";
import sound from '../assets/alarm.mp3'



function Pomodoro(){

    const [isRunning, setisRunning] = useState(false);
    const [elapsedTime, setelapsedTime] = useState(0);
    const [isPlaying, setisPlaying] = useState(false);
    const intervalIdRef = useRef(null);
    let audio = new Audio(sound);

    


     useEffect(() => {

        if(isRunning){
            if(elapsedTime){
                intervalIdRef.current = setInterval(() => {
                    setelapsedTime((elapsedTime) => elapsedTime - 100 );
                    
                }, 10);
            }
            if(elapsedTime == 0){
                setisRunning(false);
                
            }
        }
        return () => {
            clearInterval(intervalIdRef.current);
           
        }   
    }, [isRunning, elapsedTime]);


    const playAudio = () => {
        audio.play();
        setisPlaying(false);
    };
    const stopAudio = () => {
         audio.pause();
        setisPlaying(true);
    };


        function start(){
            setisRunning(true);
            stopAudio();
        }
    
        function stop(){
            setisRunning(false);
            playAudio();
        }
    
        function reset(){
            setelapsedTime(0);
            setisRunning(false);
            stopAudio();
            setisPlaying(false);
        }

        function substract() {
            setelapsedTime(elapsedTime - 10000);
            if (elapsedTime == 0 ){
                setelapsedTime(0);
                setisRunning(false);
                setisPlaying(false);
                 
            }
        }

        function add(){
            setelapsedTime(elapsedTime + 10000);
        }
    
        function PomoTimer(){
    
            let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
            let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
            let Seconds = Math.floor(elapsedTime / (1000) % 60);

            
    
            hours = String(hours).padStart(2,"0");
            minutes = String(minutes).padStart(2,"0");
            Seconds = String(Seconds).padStart(2,"0");
    
            return `${hours}:${minutes}:${Seconds}`;
        }

    return (

        

        <div>
            <div className="Pomodoro">
                <button onClick={substract}> UWU </button>  
                <div className="DisplayPomodoro">{PomoTimer()}</div>
                <button onClick={add}>OWO</button>  
                <div className="ControllsPomodoro">
                <button onClick={start}>Start</button>
                <button onClick={stop}>Pause</button>
                <button onClick={reset}>Reset</button>
                </div>
            </div>
        </div>
    );
}
export default Pomodoro;