import { useCallback, useEffect, useMemo, useState } from "react";
import ButtonReturn from "./ButtonReturn"
//For a simple count increase, Method 1 is enough. We use useCallback when preserving a function reference is useful, particularly when passing functions to memoized child components or using them as dependencies in other Hooks.
const UseCallBackProcess = () => {
     // const timer =useCallback(()=>{
  //    //function logic synnatx for usecallback
  // },[])
  const [count,setCount] = useState(0)
  const [theme,setTheme] = useState(false)

//    //method 2this for understand and method 1,2,3 just see code with command code line code study****************************************or
//   const increment = ()=>{ console.log("rendering1");
//   setCount((p)=>p+1)
//   }
//   const data = useCallback(()=>{
//       increment()//incremet ( ) outer call panna
//   },[increment])
//   console.log("rendering");
//Here, increment is recreated on every render.Therefore, data is also recreated on every render. Your useCallback isn't providing the expected benefit.
   //task2 props - You don't need the separate increment function. this is for used 
   const data = useCallback(() => {
    console.log("rendering1");
    setCount((p) => p + 1);
}, []);
 return (
   <>
   <h1> {count}</h1>  {/*but count we button->data->usecallback()->to reuse code in react->ula->incremet->outer incremet code logic*/}
   <button onClick={data}>count increase</button>
   <div>{theme?"Dark":"Light"}</div> {/*theme direct code writter  */}
   <button onClick={()=>setTheme((p)=>!p)}>{theme?"Light":"Dark"}</button><hr />
   <ButtonReturn newdatas={data} count={count} />{/*propstask2 child call newdatas in parent data line 23 data so  */}
   </>
  )
}

export default UseCallBackProcess

//<button onClick={()=>setCount((p)=>p+1)}>count increase</button> short method1
// Both involve functions, but they have different purposes.
//-----------------------------------------------------------------------------------

//method 3 const increment = useCallback(() => {
//     console.log("rendering1");
//     setCount((p) => p + 1);
// }, []);

// <button onClick={increment}>Count Increase</button>
//----------------------------------------------------------------------
// 4. Remember this syntax
// const functionName = useCallback(() => {
//     // function logic
// }, [dependencies]);

//---------------------------------------------------------------------------------
// why we we  console.log("rendering");console.log("rendering1"); this code we can dont in ui then why
// Correct! We don't need console.log() in our actual application UI.

// We added those two console statements only to understand and observe how React works.

// Let's see why we used each one.

// 1. console.log("Rendering")
// console.log("Rendering");

// This is outside the function.

// We use it to check how many times the component renders.

// Page loads → prints Rendering.

// Count changes → prints Rendering again.

// Theme changes → prints Rendering again.

// 2. console.log("rendering1")
// const increment = () => {
//     console.log("rendering1");
//     setCount((p) => p + 1);
// };

// This is inside the increment function.

// We use it to check whether the increment function is executing.

// Click count button → prints rendering1.

// Change theme → doesn't print rendering1.

// 3. Difference
// Console

// What we check

// Rendering

// Component execution

// rendering1

// Increment function execution

// Remember:

// console.log() is for developers to test and debug code. It is not necessary for displaying anything in the UI.

// In real projects, you can remove these logs when they are no longer needed.

//-----------------------------------------------------------------------------------
// Main difference:
// - useCallback → Memoizes a function.
// - useMemo → Memoizes a calculated value.

// Step 1: What is a function?
// Look at this:
// const increment = () => {
//     console.log("Hello");
// };


// We created a function called increment.
//----------------------------------------------------------------------------------
// const increment = () => {
//     console.log("rendering1");
//     setCount((p) => p + 1);
// };

// const data = useCallback(() => {
//     increment();
// }, [increment]); now i understand we call 1st we data one () in onclick and we call directly and inside that we anther () increment useing usecallback function and we write serqate code for increment
// Yes! Now you've understood the function flow correctly.

// Let's confirm your understanding:

// const increment = () => {
//     console.log("rendering1");
//     setCount((p) => p + 1);
// };

// const data = useCallback(() => {
//     increment();
// }, [increment]);

// Button:

// <button onClick={data}>Count Increase</button>

// Execution flow:

// You click the button.

// data function executes.

// Inside data, increment() is called.

// increment executes its code.

// rendering1 prints.

// setCount increases the count.

// React renders the component again.

// One small correction to remember:

// We are not using useCallback to call increment. We are using it to remember the data function. increment() is simply called from inside data.

// And yes, we can write the increment logic separately to keep the code organized.

// You've got the main concept now!

// js we callback but in react we call it callback function to use code right
// Almost correct! Let's make one small distinction.

// In JavaScript
// A callback function is a function passed as an argument to another function, so it can be executed by that function.

// Example:

// function greet(callback) {
//     callback();
// }

// function hello() {
//     console.log("Hello");
// }

// greet(hello);

// Here, hello is a callback function.

// In React
// useCallback() is a React Hook.

// It remembers a function between renders.

// const increment = useCallback(() => {
//     setCount((p) => p + 1);
// }, []);

// Remember the difference
// Term

// Meaning

// Callback function (JavaScript)

// Function passed to another function

// useCallback (React)

// Hook that remembers a function reference

// Important: useCallback and callback function are not the same thing.

//--------------------------------------------------------------------------------------------------