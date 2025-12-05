import React from "react";

export default function Profile({ name, age, email, address, image }) {
  return (
    <div
      style={{
        border: "3px solid #ff7f50",
        borderRadius: "20px",
        padding: "20px",
        width: "350px",
        margin: "20px auto",
        textAlign: "center",
        background: "linear-gradient(135deg, #ffe4e1, #fff0f5)",
        boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <img
        src={image}
        alt="Profile"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          border: "4px solid #ff7f50",
          objectFit: "cover",
        }}
      />
      <h2 style={{ color: "#ff4500", marginTop: "15px" }}>{name}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Email:</strong> {email}</p>

      <p><strong>Address:</strong> {address}</p>
      
    </div>
  );
}
