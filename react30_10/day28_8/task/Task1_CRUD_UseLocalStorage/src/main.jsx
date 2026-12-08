
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
//recap= Previous concept	Where we will apply it
// useState()	All 3 tasks
// useEffect()	LocalStorage, timer cleanup, API fetching
// Array of objects	Student and user data
// Spread operator ...	Adding and updating records
// map()	Displaying students and users
// filter()	Delete and search
// find() / findIndex()	Finding records to edit
// Conditional rendering	Edit mode, loading, errors, timer buttons
// Props	Parent-to-child data passing
// Component separation	Separate components
// useRef()	Input focus and stopwatch interval
// useMemo()	Search, sorting and filtered data
// useCallback()	Event handlers passed to child components
// React.memo()	Prevent unnecessary child re-rendering
// useContext()	Shared theme if we add theme switching
// async/await	API fetching
// try/catch	API error handling
// localStorage	Saving student data