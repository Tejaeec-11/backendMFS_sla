import { useRef, useState } from "react";

const Counter = () => {
  const timerRef = useRef(null);
  const [counter, setCounter] = useState(0);

  const handleClick = () => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => {
      setCounter((p) => p + 1);
    }, 1000);
  };

  const handleStop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    // setCounter(0)
  };

  return (
<section className="mx-6 my-6 rounded-2xl border p-10 flex flex-col justify-center items-center bg-amber-200 border-amber-300 text-slate-900">
<div className="mb-4 flex items-center gap-3">
<span className="text-xs font-semibold uppercase tracking-wide opacity-80">Counter Component</span>
</div>

<div className="flex flex-col gap-6 justify-center items-center">
<h3 className="p-3 my-2 flex justify-center items-center text-2xl font-bold w-28 h-28 rounded-full shadow bg-white text-slate-900">{counter}</h3>

<div>
<button onClick={handleClick}className="bg-green-500 hover:bg-green-600 text-white font-semibold rounded-2xl py-2 px-4 text-center w-28 mx-3 cursor-pointer">Start</button>
<button onClick={handleStop} className="bg-red-500 hover:bg-red-600 text-white font-semibold rounded-2xl py-2 px-4 text-center w-28 mx-3 cursor-pointer">Stop</button>
</div></div>
</section>
  );
};
export default Counter
