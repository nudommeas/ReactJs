import React, { useState } from "react";

function Theme() {
  const [theme, setTheme] = useState(0);
  const themes = ["light", "dark", "blue", "green", "Orange", "darkLava"];

  const nextClick = () => {
    setTheme((theme + 1) % themes.length);
  };
  const prevClick = () => {
    setTheme((theme - 1 + themes.length) % themes.length);
  };
  const defaultClick = () => {
    setTheme(0);
  };
  return (
    <div>
      <p>Current Theme: {themes[theme]}</p>
      <button onClick={defaultClick}>Default</button>
      <button onClick={prevClick}>Previous</button>
      <button onClick={nextClick}>Next</button>
      <p>
        themes {theme + 1} of {themes.length}
      </p>
    </div>
  );
}

export default Theme;
