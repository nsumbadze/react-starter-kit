import React, { useState } from "react";
import questions from "../data/questions";

function Practice() {
  const [index, setIndex] = useState(0);
  const card = questions[index];

  if (!card) return <p>No questions yet.</p>;

  const last = index === questions.length - 1;

  return (
    <article>
      <div aria-live="polite">
        <small>
          React practice / {index + 1} of {questions.length}
        </small>
        <h1>{card.question}</h1>
      </div>
      <details key={index}>
        <summary>Answer</summary>
        <p>{card.answer}</p>
      </details>
      <button onClick={() => setIndex(last ? 0 : index + 1)}>
        {last ? "Start over" : "Next question"}
      </button>
    </article>
  );
}

export default Practice;
