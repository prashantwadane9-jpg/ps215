import { Component } from "react";

class EventDemo extends Component
{
    constructor()
    {super();
        this.state={companyname:'',name:'',city:''}
    }
    changecompanyname=(event)=>

{
    this.setState({
        companyname:event.target.value
    })
}
changename(event)
{
    this.setState({
name:event.target.value
    })
}
render(){
    return<div>
        <h1>enter the company name:</h1>
        <input type="text" id="cname"  onChange={this.changecompanyname}/>
        <h2>u have entered company name:{this.state.companyname}</h2>
        <h1>Enter the name:</h1>
        <input type="text" id="name" onChange={this.changename.bind(this)}/>
        <h2>i have entered name as:{this.state.name}</h2>
        <h1>enter a city:</h1>
        <input type="text" id="city"
        onChange={(event)=>{this.setState({city:event.target.value})}}/>
        <h2> u have entered city as:{this.state.city}</h2>

    </div>
}
    
}
export default EventDemo;