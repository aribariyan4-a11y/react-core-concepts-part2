import Counter from './Counter';
import Batsman from './Batsman';
import './App.css'

function App() {
function handleClick(){
  alert('I am clicked.')
}  
 const handleClick3 = () => {
  alert('I am clicked 3')
 }
 const handleAdd5 = (num) => {
  const newNum = num + 5;
  alert(newNum);
 }
  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2(){
        alert('clicked 2')
      }}>Click Me2</button>
      <button onClick={handleClick3}>Click Me 3</button>
      <button onClick={() => alert('i am clicked 4')}>Click Me 4</button>
      <button onClick={() => handleAdd5(44)}>Click Add 5</button>
    </>
  )
}

export default App
