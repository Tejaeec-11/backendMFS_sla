//task2
import { useCallback, useEffect, useState } from "react";

const CounterWithCallback = () => {

    const [count, setCount] = useState(0);
    const [theme, setTheme] = useState(false);

    // Increment
    const increment = useCallback(() => {
        setCount(prev => prev + 1);
    }, []);

    // Decrement
    const decrement = useCallback(() => {
        setCount(prev => prev - 1);
    }, []);

    // Reset
    const reset = useCallback(() => {
        setCount(0);
    }, []);

    // Check function references
    useEffect(() => {
        console.log("Function references changed");
    }, [increment, decrement, reset]);

    console.log("Component rendering");

    return (
        <div style={{
            backgroundColor: theme ? "#222" : "#fff",
            color: theme ? "#fff" : "#222",
            padding: "20px",
            minHeight: "100vh"
        }}>

            <h2>Counter With useCallback</h2>

            <h3>Count: {count}</h3>

            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>

            <br /><br />

            <button onClick={() => setTheme(!theme)}>
                {theme ? "Light Theme" : "Dark Theme"}
            </button>

        </div>
    );
};

export default CounterWithCallback;

// 4. Compare console output
// Open browser → Inspect → Console.
// Action	Without useCallback	With useCallback
// Initial render	Effect runs	Effect runs
// Increment	Effect runs	No effect
// Decrement	Effect runs	No effect
// Reset	Effect runs	No effect
// Theme change	Effect runs	No effect

// React StrictMode may cause extra logs during development.

// React remembers the function reference between renders while its dependencies remain unchanged.
// Important concepts
// Hook	Purpose
// useState()	Stores count and theme
// useCallback()	Caches a function reference
// useEffect()	Checks when dependencies change

// Remember this for interviews:
// - useMemo() → Memoizes a value.
// - useCallback() → Memoizes a function.
// - useEffect() → Runs side effects when dependencies change.