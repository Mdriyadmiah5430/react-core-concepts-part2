import Counter from './counter'; // file: Counter.jsx
import Batsman from './Batsman'; // file: Batsman.jsx
import './App.css';

function App() {
  function handleClick() {
    alert('I am clicked');
  }

  const handleClick3 = () => {
    alert('click3');
  };

  return (
    <>
      <h1>Vite + React</h1>

      <Counter />
      <Batsman />

      <button onClick={handleClick}>click me</button>
      <button onClick={function handleClick2() {
        alert('clicked2');
      }}>click me2</button>
      <button onClick={handleClick3}>click3</button>
      <button onClick={() => alert('click4')}>click4</button>
    </>
  );
}

export default App;
