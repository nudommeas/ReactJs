import React, { useState } from "react";
import img1 from "../assets/images.png";
import img2 from "../assets/images2.png";
import img3 from "../assets/images3.png";
import img4 from "../assets/images4.png";

function ImageCarousel() {
  const [index, setIndex] = useState(0);
  const images = [img1, img2, img3, img4];

  const nextImg = () => {
    setIndex((index + 1) % images.length);
  };
  const prevImg = () => {
    setIndex((index - 1 + images.length) % images.length);
  };
  return (
    <div>
      <img width={300} height={200} src={images[index]} alt="carousel" />
      <button onClick={prevImg}>Previous</button>
      <button onClick={nextImg}>Next</button>
      <p>
        Image {index + 1} of {images.length}
      </p>
    </div>
  );
}

export default ImageCarousel;
