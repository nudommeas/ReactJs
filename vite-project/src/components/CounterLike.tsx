import React from "react";

interface Props {
  count: number;
  onClick: () => void;
}
function CounterLike({ count, onClick }: Props) {
  return <button onClick={onClick}>CounterLike: {count}</button>;
}

export default CounterLike;
