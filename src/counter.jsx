import { useState } from "react"

export default function Counter(){

    const [count,setCount] = useState(0);
    const clickHandler = ()=>{
        const newCount = count+1;
        setCount(newCount)

    }
    const counterstyle={
        border:'2px solid yellow'
    }
    return(
        <div style={counterstyle}>
            <h3>count : {count}</h3>
            <button onClick={clickHandler}>Add</button>
        </div>
    )
}