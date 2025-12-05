import React from "react";

export default function Greeting({ text }) {
  return (
    <h2
      style={{
        color: "#008080",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        marginTop: "20px",
      }}
    >
      Hello, {text}!
    </h2>
  );
}
