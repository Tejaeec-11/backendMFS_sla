import countersprocess from "../hooks/countersprocess";
import useCounter from "../hooks/useCounter"
const Counter = () => {
   const {count,increment,decrement,reset} = countersprocess(0)//inga return logic call pannanum
 return (                                   //oruseCounter(0)
      <>
          <h1>{ count }</h1>
          <button onClick={increment}>InCrement</button>
          <button onClick={decrement}>DeCrement</button>
          <button onClick={reset}>Reset</button>
      </>
  );
};

export default Counter;

//wht use?
// import countersprocess from "../hooks/countersprocess";//normal function with use athu hook function 
// import useCounter from "../hooks/useCounter" both work but coustom hook identify idu use panna easy readablity