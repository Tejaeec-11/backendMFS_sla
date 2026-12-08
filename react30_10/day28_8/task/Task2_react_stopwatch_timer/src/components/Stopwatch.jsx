
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import LapList from "./LapList";

const Stopwatch = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  const timerRef = useRef(null);

  // Start timer
  const handleStart = useCallback(() => {
    setIsRunning(true);
  }, []);

  // Pause timer
  const handlePause = useCallback(() => {
    setIsRunning(false);
  }, []);

  // Resume timer
  const handleResume = useCallback(() => {
    setIsRunning(true);
  }, []);

  // Reset timer
  const handleReset = useCallback(() => {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
  }, []);

  // Format time
  const formattedTime = useMemo(() => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return (
      String(hours).padStart(2, "0") + ":" +
      String(minutes).padStart(2, "0") + ":" +
      String(secs).padStart(2, "0")
    );
  }, [seconds]);

  // Timer effect
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(timerRef.current);
    };
  }, [isRunning]);

  // Lap
  const handleLap = useCallback(() => {
    setLaps((prev) => [...prev, formattedTime]);
  }, [formattedTime]);

  return (
    <>
      <h2>STOPWATCH</h2>
      <h1>{formattedTime}</h1>
      {!isRunning && seconds === 0 && (<button onClick={handleStart}>Start</button> )}
      {isRunning && (<button onClick={handlePause}>Pause</button>)}
      {!isRunning && seconds > 0 && (<button onClick={handleResume}>Resume</button>)}
      <button onClick={handleReset}>Reset</button><button onClick={handleLap} disabled={!isRunning}>Lap</button>
      <LapList laps={laps} />
    </>
  );
};

export default Stopwatch;
