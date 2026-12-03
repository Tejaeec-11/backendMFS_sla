import Task1EmployeeManagement from "./components/Task1EmployeeManagement";
import Task2ProductManagement from "./components/Task2ProductManagement";
import Task3UserManagement from "./components/Task3UserManagement";

const App = () => {
  return (
    <>
      <Task1EmployeeManagement />
      <Task2ProductManagement />
      <Task3UserManagement />
    </>
  );
};

export default App;


// Important – How useMemo() works here
// Task	useMemo calculation	Dependencies
// Task 1	Search + Department + Salary sort	search, department, sort
// Task 2	Search + Category + Price sort	products, search, category, sort
// Task 3	Search + Gender + Age sort	users, search, gender, sort

// Why theme is not included in dependencies:

// When you click Dark Mode:
// 1. dark state changes.
// 2. Component re-renders.
// 3. useMemo() checks its dependencies.
// 4. Since search, filter, sorting and data haven't changed, it reuses the previous calculation.
// Why [...array] is used:
// let result = [...products];


// It creates a copy of the original array before sorting. So the original API data is not modified.