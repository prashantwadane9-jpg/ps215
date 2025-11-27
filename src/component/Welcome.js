import React from "react";
//Arrow function syntax for functional component
const Welcome=()=>
{
    return<div className="Welcome">
        <h1>this is arrow function syntax for functional component</h1>
    </div>
}
//export default Welcome
//without jsx
const Greet=()=>
{
    return React.createElement('div',{className:"d1"},
        React.createElement('h1',null,'this is heading tag'),
        "this is div tag"
    );
}
export{Welcome,Greet};
