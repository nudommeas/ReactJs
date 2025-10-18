import React, { useState } from "react";
import { sculptureList } from "./sculpture";

function Gallery() {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const sculpture = sculptureList[index];

  const hasPrev = index > 0;
  const hasNext = index < sculptureList.length - 1;

  const clickNext = () => {
    // setIndex((index + 1) % sculptureList.length);
    if (hasNext) {
      setIndex(index + 1);
    }
  };
  const prevNext = () => {
    // setIndex((index - 1 + sculptureList.length) % sculptureList.length);
    if (hasPrev) {
      setIndex(index - 1);
    }
  };
  const homeClick = () => {
    setIndex(0);
  };
  const handleClick = () => {
    setShowMore(!showMore);
  };
  return (
    <>
      <button onClick={homeClick}>Home</button>
      <button onClick={prevNext}>Previous</button>
      <button onClick={clickNext}>Next</button>
      <h1>
        {sculpture.name}
        by {sculpture.artist}
      </h1>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>
      <button onClick={handleClick}>
        {showMore ? "Hide details" : "Show details"}
      </button>
      {showMore && <p>{sculpture.description}</p>}
      <br />
      <img width={200} height={200} src={sculpture.url} alt={sculpture.alt} />
    </>
  );
}

export default Gallery;
