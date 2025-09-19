import Counter from './counter';
import Batsman from './batsman';
import './App.css'

function App() {
  function handleClick(){
    alert('I am clicked')
  }
  const addnum = (num) =>{
    const newnum = num +2 ;
    alert(newnum);
  }
  

  return (
    <>
     
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>click me</button>
      <button onClick={()=>addnum(7)}>click me,babe</button>
      
      
    </>
  )
}

export default App
