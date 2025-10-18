import React, { useState } from "react";

function InspirationGenerator() {
  const [quote, setQuote] = useState(0);
  const quotes = [
    "Don’t let yesterday take up too much of today.” — Will Rogers",
    "Ambition is putting a ladder against the sky.",
    "A joy that's shared is a joy made double.",
    "give me more motivations",
  ];
  const next = () => {
    setQuote((quote + 1) % quotes.length);
  };
  const prev = () => {
    setQuote((quote - 1 + quotes.length) % quotes.length);
  };
  return (
    <div>
      <p>{quotes[quote]}</p>
      <button onClick={prev}>Previous</button>
      <button onClick={next}>Next</button>
      <p>
        Quote {quote + 1} of {quotes.length}
      </p>
    </div>
  );
}

export default InspirationGenerator;
