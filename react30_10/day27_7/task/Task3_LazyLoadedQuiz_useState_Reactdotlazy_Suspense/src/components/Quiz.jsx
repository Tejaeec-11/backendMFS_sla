
import { useState } from "react";

const Quiz = () => {

  const questions = [
    {
      question: "Which hook is used for state?",
      options: ["useEffect", "useState", "useRef"],
      answer: "useState"
    },
    {
      question: "Which hook is used for side effects?",
      options: ["useMemo", "useEffect", "useContext"],
      answer: "useEffect"
    },
    {
      question: "Which method is used to filter an array?",
      options: ["map()", "filter()", "reduce()"],
      answer: "filter()"
    }
  ];

  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Calculate score
  const score = questions.filter(
    (e, index) => selected[index] === e.answer
  ).length;

  const handleRestart = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <>
      <h1>React Quiz</h1>

      {questions.map((e, index) => (
        <div key={index}>
          <h3>{e.question}</h3>

          {e.options.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name={`question${index}`}
                checked={selected[index] === option}
                disabled={submitted}
                onChange={() =>
                  setSelected((prev) => ({
                    ...prev,
                    [index]: option
                  }))
                }
              />
              {option}
              <br />
            </label>
          ))}
        </div>
      ))}

      {!submitted ? (
        <button
          onClick={() => setSubmitted(true)}
          disabled={Object.keys(selected).length !== questions.length}
        >
          Submit
        </button>
      ) : (
        <>
          <h2>Score: {score}/{questions.length}</h2>

          <button onClick={handleRestart}>
            Restart
          </button>
        </>
      )}
    </>
  );
};

export default Quiz;
