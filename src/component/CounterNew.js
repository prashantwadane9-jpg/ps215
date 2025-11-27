import { useState } from "react";
export const CounterNew=()=>
{
    const[count,setcount]=useState(100);
    const[name,setname]=useState("");
    return<div>
        <h1>count is {count}</h1>
        <h3>hello{name}</h3>
        <button onClick={()=>{setcount(count-1);setname("prashant")}}>click</button>
    </div>
}