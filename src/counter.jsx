import { useState } from "react";

export default function Counter() {
    const [count, setcount] = useState(0);
  const counterStyle = {
    border: '2px solid yellow',
    padding: '10px',
    margin: '10px'
  };
const handleAdd = () =>{
  const newCount=count + 1;
  setcount(newCount)
}
  return (
    <div style={counterStyle}>
      <h3>Count: {count}</h3>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
