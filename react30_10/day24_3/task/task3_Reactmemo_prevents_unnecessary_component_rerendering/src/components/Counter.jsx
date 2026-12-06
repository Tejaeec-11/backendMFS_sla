
const Counter = ({ count, increment, decrement }) => {

    console.log("Counter component rendering");

    return (
        <div>
            <h2>Counter Application</h2>

            <h3>Count: {count}</h3>

            <button onClick={increment}>Increment</button>

            <button onClick={decrement}>Decrement</button>
        </div>
    );
};

export default Counter;
