import { useState } from "react";
import { useEffect } from "react";
export const Counter=()=>
{
    //const [c1,setc1]=usestate(0);
    var _usestate=useState(0);
    const c1=_usestate[0];
    const setc1=_usestate[1];

    const[count,setcount]=useState(0);

    useEffect(()=>
    {
        document.title='you clicked ${c1} times';
    })
    //it will be called two times when component is
    //rendered for first time and when state changes 
    useEffect(()=>{
        console.log("useEffect called\n");
        setcount(()=>c1*2)
},[c1])
return(<div>
    <h3>react demo with useStateand useEffect hook</h3>
    <h2>{count}</h2>
    <button onClick={()=>setc1(c1+1)}>count{c1}</button>
</div>)
}