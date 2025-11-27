const PropsWithFun=(props)=>
{var num1=parseInt(props.num1)
    var res='';
    if(num1%2===0){
        res="num1 is even";
    }else{
        res="num1 is odd";
    }
    return<div>
        <h1>my name is {props.name}</h1>
        <h2>state name is {props.state}</h2>
        <h3>my education is {props.edu}</h3>
        <h4>{props.num1} is {res}</h4>
    </div>
}

const PrintName=()=>
{
    return<h1>my name is prashant</h1>
}
export{PropsWithFun,PrintName};