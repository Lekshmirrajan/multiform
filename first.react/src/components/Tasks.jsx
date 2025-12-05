import React from "react";

function Tasks() {
  const taskList = [
    { id: 1, name: "a" },
    { id: 2, name: "b" },
    { id: 3, name: "c" },
  ];

  return (
    <div>
      <ul>
        {taskList.map((task) => (
          <li
            key={task.id}
            style={{
              color: task.id === 2 ? "red" : "green", 
              fontWeight: "bold",
            }}
          >
            {task.name} 
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tasks;
