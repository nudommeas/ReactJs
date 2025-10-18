import React, { useState } from "react";

function Form2() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setFirstName(e.target.value);
  // };
  // const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setLastName(e.target.value);
  // };
  const handleReset = () => {
    setFirstName("");
    setLastName("");
  };
  return (
    <form>
      <input
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <input
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
      <h1>
        Hi, {firstName} {lastName}
      </h1>
      <button onClick={handleReset}>Reset</button>
    </form>
  );
}

export default Form2;
