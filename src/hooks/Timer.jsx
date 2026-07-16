import React, {useState, useEffect, useRef} from "react";



function Timer(){

    
    const [isRunning, setisRunning] = useState(false);
    const [elapsedTime, setelapsedTime] = useState(0);
    const intervalIdRef = useRef(null);
    const startTimeRef = useRef(0);

    useEffect(() => {

        if(isRunning){
            intervalIdRef.current = setInterval(() =>{
                setelapsedTime(Date.now() - startTimeRef.current);
            }, 10);
        }
        return () => {
            clearInterval(intervalIdRef.current);
        }
    }, [isRunning]);


    function start(){
        setisRunning(true);
        startTimeRef.current = Date.now() - elapsedTime;
    }

    function stop(){
        setisRunning(false);
    }

    function reset(){
        setelapsedTime(0);
        setisRunning(false);
    }

    function formatTime(){

        let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
        let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
        let Seconds = Math.floor(elapsedTime / (1000) % 60);

        hours = String(hours).padStart(2,"0");
        minutes = String(minutes).padStart(2,"0");
        Seconds = String(Seconds).padStart(2,"0");

        return `${hours}:${minutes}:${Seconds}`;

    }

    return(
        <div className="Timer">
         <div className="display"> {formatTime()} </div> 
            <div className="controls">
                <button onClick={start}>Start</button>
                <button onClick={stop}>Pause</button>
                <button onClick={reset}>Reset</button>
            </div>
        </div>
        
    );
}

export default Timer