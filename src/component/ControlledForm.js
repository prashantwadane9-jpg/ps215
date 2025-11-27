import { Component } from "react";
import './ControlledForm.css';
class ControlledForm extends Component{
    constructor(){
        super();
        this.state={
            username:'',
            address:'',
            profession:''
        };
    }
    onformsubmit =(event)=>{
        alert(this.state.username + " "
             +this.state.address + " "
             +this.state.profession);

             event.preventDefault();
        
    }
    changestate =(event)=>{
        this.setState({
            [event.target.name]:event.target.value
        })
    }
    changeUsername=(event)=>{
        this.setState({
            username:event.target.value
        })
    }
    render(){
        return(<div>
            <form onSubmit={this.onformsubmit}>
                <h1>ControlledForm example </h1>
                <label>Username:</label>
                <input type="text" name="username"
                value={this.state.username} onChange={this.changestate}/><br></br>
                <label>Address:</label>
                <textarea name="address"
                value={this.state.address} onChange={this.changestate}/><br></br>
                <select name='profession' onChange={this.changestate}/><br/>
                <option value={"none"} selected disbled hidden>select an option</option>
                <option value={"teacher"}>Teacher</option>
                <option value={"farmer"}>Farmer</option>
                <option value={"engineer"}>Engineer</option>
                <option>Doctor</option>
                </select>
                <button type="submit">submit</button>
            </form>
        </div>)
    }

}
export default ControlledForm;