import React, { useState } from "react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

interface Props {
  onClick: () => void;
}

function Like({ onClick }: Props) {
  const [status, setStatus] = useState(false);

  const toggle = () => {
    setStatus(!status);
    onClick();
  };

  if (status) {
    return <AiFillHeart color="red" size={30} onClick={toggle} />;
  } else {
    return <AiOutlineHeart size={30} onClick={toggle} />;
  }
}

export default Like;
