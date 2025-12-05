import React from 'react';
const Events = () => {
  const handleClick = () => {
    console.log('Button was clicked!');
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
};

export default Events;