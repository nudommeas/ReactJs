import React, { useState } from "react";

interface Props {
  count: number;
  onclick: () => void;
}
function Count({ count, onclick }: Props) {
  return <button onClick={onclick}>Click {count} times</button>;
}

export default Count;
