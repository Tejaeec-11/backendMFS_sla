//task3
import { useState } from "react";
import Employee from "./components/Employee";
import Counter from "./components/Counter";

// Employee data outside App
const employees = [
    { id: 1, name: "Arun", role: "Developer" },
    { id: 2, name: "Bala", role: "Designer" },
    { id: 3, name: "Charan", role: "Tester" },
    { id: 4, name: "Divya", role: "Manager" },
    { id: 5, name: "Ezhil", role: "HR" }
];

const App = () => {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    console.log("App component rendering");

    return (
        <div>
            <h1>Employee Management</h1>

            <Counter
                count={count}
                increment={increment}
                decrement={decrement}
            />

            <hr />

            <Employee employees={employees} />
        </div>
    );
};

export default App;


// 4. Verify in Console
// Open browser → Inspect → Console.

// Initial render:
// App component rendering
// Counter component rendering
// Employee component rendering


// Click Increment:
// App component rendering
// Counter component rendering


// Click Decrement:
// App component rendering
// Counter component rendering


// Employee does not re-render
// 5. What if you remove React.memo()?
// In Employee.jsx, change:
// export default React.memo(Employee);


// To:
// export default Employee;


// Now click Increment.
// App component rendering
// Counter component rendering
// Employee component rendering


// Employee renders again!
// 6. Understand the concept
// Why did we declare employees outside App?

// Because if we declare the array inside App, every time App renders, a new array reference is created.

// React.memo() compares props using shallow comparison.
// - Same props reference → skips unnecessary rendering.
// - Different props reference → renders again.
// Final interview revision
// Concept	Purpose
// useMemo()	Memoizes a value
// useCallback()	Memoizes a function
// React.memo()	Memoizes a component

// Task 3 completed: You have used parent state, props, component separation and React.memo() to prevent unnecessary Employee component rendering.
