//task2 compare with to without
import { useEffect, useState } from "react";

const CounterWithoutCallback = () => {

    const [count, setCount] = useState(0);
    const [theme, setTheme] = useState(false);

    // Normal functions
    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    const reset = () => {
        setCount(0);
    };

    // useEffect to check function references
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

            <h2>Counter Without useCallback</h2>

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

export default CounterWithoutCallback;

// What happens?
// Every time the component renders:
// - increment gets a new function reference.
// - decrement gets a new function reference.
// - reset gets a new function reference.
// Therefore, the useEffect() runs again because its dependencies have changed.
