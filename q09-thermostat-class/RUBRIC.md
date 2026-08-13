# Q9 self-grading checklist (5 points)

- [ ] (1) `import React, { Component } from 'react';` and
      `class Thermostat extends Component` with a `render()` method that returns
      the JSX.
- [ ] (1) `constructor(props)` calls `super(props)` first and assigns
      `this.state = {...}` directly (only place you may assign to `this.state`).
- [ ] (1) Every handler is bound in the constructor — or written as a class
      property arrow function. An unbound handler makes `this` undefined at click
      time.
- [ ] (1) Updates go through `this.setState({...})`, never
      `this.state.temp = ...`. Props are read as `this.props.step`.
- [ ] (1) Controlled input (`value={this.state.input}` + `onChange`), clamping,
      and the three-way Heating / Cooling / Comfortable conditional.

Classic error: `TypeError: Cannot read properties of undefined (reading 'setState')`
means you forgot to bind the handler.
