import { useState } from "react";

export default function Batsman() {
    const [runs, setRuns]= useState(0);
    const handleRuns = () => {
        const updateRuns=runs + 1;
        setRuns(updateRuns)
    }
    const handleFour= () =>{
        const updateRuns=runs + 4;
        setRuns(updateRuns)
    }
    const handleSix =() => {
        const updateRuns =runs + 6;
        setRuns(updateRuns)
    }
  return (
    <div>
      <h3>Player: Bangla Batsman</h3>
      {
        runs > 50 && <p>your score: 50</p>
      }
      <h1>score: {runs}</h1>
      <button onClick={handleRuns}>singles</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>six</button>
    </div>
  );
}
