import React, { useEffect, useRef, useState } from "react";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleStart = () => {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
  };

  const handleStop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const handleReset = () => {
    handleStop();
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps([...laps, time]);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  return (
    <div className="max-w-md mx-auto p-6 text-center">
      <h1 className="text-2xl font-bold mb-6">Stopwatch</h1>
      <p className="text-5xl font-bold mb-6">{formatTime(time)}</p>

      <div className="flex justify-center flex-wrap gap-3">
        <button onClick={handleStart} className="bg-green-600 text-white px-4 py-2 rounded">Start</button>
        <button onClick={handleStop} className="bg-red-600 text-white px-4 py-2 rounded">Stop</button>
        <button onClick={handleReset} className="bg-gray-700 text-white px-4 py-2 rounded">Reset</button>
        <button onClick={handleLap} className="bg-blue-600 text-white px-4 py-2 rounded">Lap</button>
      </div>

      <div className="mt-6 text-left">
        <h2 className="font-semibold mb-2">Lap Times</h2>
        {laps.map((lap, index) => (
          <p key={index} className="border-b p-2">Lap {index + 1}: {formatTime(lap)}</p>
        ))}
      </div>
    </div>
  );
};

export default Stopwatch;
