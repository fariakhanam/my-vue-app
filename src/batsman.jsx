import { useState } from "react"

export default function Batsman(){
    const [runs,setRuns] = useState(0);
    const[six,setSix] =useState(0)
    const countruns = ()=>{
        const singlerun = runs+1;
        setRuns(singlerun);
    }

    const counruns = ()=>{
        const sixrun = runs+6;
         const sixes = six + 1;
        setSix(sixes);
        setRuns(sixrun);
    }
   
    return(
        <div>
            <h3>players: Bangla batsman</h3>
            <h2>six:{six}</h2>
            <h1>score:{runs}</h1>
            <button onClick={countruns}>singles</button>
            <button>four</button>
            <button onClick={counruns}>six</button>
        </div>
    )
}