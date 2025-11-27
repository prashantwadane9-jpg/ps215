import { Component } from "react";

class Calculator extends Component {
  constructor() {
    super();
    this.state = {
      num1: "",
      num2: "",
      result: ""
    };
  }

  NNum1 = (event) => {
    this.setState({ num1: event.target.value });
  };

  NNum2 = (event) => {
    this.setState({ num2: event.target.value });
  };

  Add = () => {
    this.setState({
      result: Number(this.state.num1) + Number(this.state.num2)
    });
  };

  Sub = () => {
    this.setState({
      result: Number(this.state.num1) - Number(this.state.num2)
    });
  };

  Mul = () => {
    this.setState({
      result: Number(this.state.num1) * Number(this.state.num2)
    });
  };

  Div = () => {
    this.setState({
      result:
        this.state.num2 !== "0"
          ? Number(this.state.num1) / Number(this.state.num2)
          : "Cannot divide by zero"
    });
  };

  render() {
    return (
      <div>
        <h1>Simple Calculator</h1>

        <input
          type="text"
          placeholder="Enter Number 1"
          onChange={this.NNum1}
        />
        <br />

        <input
          type="text"
          placeholder="Enter Number 2"
          onChange={this.NNum2}
        />
        <br /><br />

        <button onClick={this.Add}>Add</button>
        <button onClick={this.Sub}>Sub</button>
        <button onClick={this.Mul}>Mul</button>
        <button onClick={this.Div}>Div</button>

        <h2>Result: {this.state.result}</h2>
      </div>
    );
  }
}

export default Calculator;
