import React, { Component } from 'react';

class Thermostat extends Component {
  constructor(props) {
    super(props);
    // The only place you assign to this.state directly.
    this.state = { temp: props.initialTemp, input: '' };

    // Without these binds, `this` is undefined inside the handlers.
    this.handleWarmer = this.handleWarmer.bind(this);
    this.handleCooler = this.handleCooler.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSet = this.handleSet.bind(this);
  }

  clamp(value) {
    return Math.min(this.props.maxTemp, Math.max(this.props.minTemp, value));
  }

  handleWarmer() {
    this.setState({ temp: this.clamp(this.state.temp + this.props.step) });
  }

  handleCooler() {
    this.setState({ temp: this.clamp(this.state.temp - this.props.step) });
  }

  handleInputChange(event) {
    this.setState({ input: event.target.value });
  }

  handleSet() {
    const value = Number(this.state.input);
    if (this.state.input.trim() === '' || Number.isNaN(value)) {
      return;
    }
    this.setState({ temp: this.clamp(value), input: '' });
  }

  render() {
    const temp = this.state.temp;
    let mode = 'Comfortable';
    if (temp > 72) {
      mode = 'Heating';
    } else if (temp < 68) {
      mode = 'Cooling';
    }

    return (
      <div>
        <h2>Target: {temp}F</h2>
        <button onClick={this.handleWarmer}>Warmer</button>
        <button onClick={this.handleCooler}>Cooler</button>
        <br />
        <input value={this.state.input} onChange={this.handleInputChange} />
        <button onClick={this.handleSet}>Set</button>
        <p>{mode}</p>
      </div>
    );
  }
}

export default Thermostat;
