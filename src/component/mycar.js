import { Component } from "react";
class Mycar extends Component
{
    constructor()
    {
        super();
        this.state={car:"TATA",color:"blue"}
    }
    changeColor=()=>{
        this.setState({
            car:"honda",
            color:"red"
        })
    }
    render()
    {
        //onclick=add()
        return<div>
            <h2>my car is {this.state.car}</h2>
            <h2>it's color is {this.state.color}</h2>
            <button onClick={this.changeColor}>change Color</button>
        </div>
    }
}
export default Mycar;