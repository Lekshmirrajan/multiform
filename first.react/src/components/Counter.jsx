import React, { useState } from "react";

function Counter() {
  const [value, setValue] = useState(5); 

  const incrementValue = () => {
    setValue(value + 5); 
    console.log("Current Value:", value + 5); 
  };

  return (
    <div style={{ padding: "20px" }}>

      <button
        onClick={incrementValue}
       
      >
        Click me
      </button>

      <p>Current Value: {value}</p>
    </div>
  );
}

export default Counter;
