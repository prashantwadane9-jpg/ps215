import { Component, useState } from "react";
class Classcounter extends Component
{
    constructor(){
        super();
        this.state={count:100,name:""};
    }
    setcount=()=>
    {this.setState({
        count:this.state.count+1,
        name:"prashant"
    });
};


    
    render(){
           return<div>
            <h1>count is {this.state.count}</h1>
            <h1>hello{this.state.name}</h1>
            <button onclick={this.setState}>click</button>
        </div>
    }
}

export default Classcounter;