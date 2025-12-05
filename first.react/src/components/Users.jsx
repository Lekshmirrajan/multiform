import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await axios.get(
          'https://jsonplaceholder.typicode.com/users'
        );

        console.log("API Response:", response.data);
        setUsers(response.data);
      } catch (error) {
        console.log('Error fetching users:', error);
        setError(error.message);
      }
    };

    loadUsers();
  }, []);

  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        User List
      </h2>

      <div style={{ 
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px"
      }}>
        {users.map((user, index) => (
          <div
            key={user.id}
            style={{
              padding: "15px",
              borderRadius: "12px",
              backgroundColor: index % 2 === 0 ? "#e3f2fd" : "#e8f5e9",
              boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3 style={{ marginBottom: "8px", color: "#333" }}>{user.name}</h3>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>City:</strong> {user.address.city}</p>
            <p><strong>Phone:</strong> {user.phone}</p>

            <button
              style={{
                marginTop: "10px",
                backgroundColor: "#1976d2",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;