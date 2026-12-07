
import { useState, lazy, Suspense } from "react";

const Quiz = lazy(() => import("./components/Quiz"));

const App = () => {

  const [start, setStart] = useState(false);

  return (
    <>
      <h1>Quiz Application</h1>

      {!start && (
        <button onClick={() => setStart(true)}>
          Start Quiz
        </button>
      )}

      {start && (
        <Suspense fallback={<h2>Loading quiz...</h2>}>
          <Quiz />
        </Suspense>
      )}
    </>
  );
};

export default App;
