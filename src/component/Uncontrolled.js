import { Component } from "react";
import React from "react";
class UnControlled extends Component{
    constructor(){
        super();
        this.updateSubmit = this.updateSubmit.bind(this);
        this.input1 = React.createRef();
        this.input2 = React.createRef();
    }
    updateSubmit(event){
        alert('Username is '+this.input1.current.value+ " and " + "companyName is " + this.input2.current.value);
    }
render(){
    return (<div>
        <form onSubmit={this.updateSubmit}>
            <h1>UnControlled Form Example</h1>
            <label>Username:
                <input type="text" ref={this.input1}/>
            </label><br></br>
            <label>Companyname:
                <input type="text" ref={this.input2}/>
            </label>
        </form>
    </div>)
}
}
export default UnControlled;
