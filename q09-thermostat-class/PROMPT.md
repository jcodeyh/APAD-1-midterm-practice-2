# Question 9 (5 points): Thermostat — CLASS component

Same skills as before, but this question must be answered with a **class-based
component**. `useState` is not allowed here.

Your task is to:

1. Create a `Thermostat` class component that `extends Component`.
2. In the `constructor(props)`, call `super(props)` and initialize
   `this.state = { temp: props.initialTemp, input: '' }`.
3. Bind every event handler in the constructor, e.g.
   `this.handleWarmer = this.handleWarmer.bind(this);`
4. Render `Target: <temp>F`.
5. `Warmer` and `Cooler` buttons change the temperature by `props.step`, using
   `this.setState(...)`. The temperature is clamped between `props.minTemp` and
   `props.maxTemp`.
6. Render a controlled text `<input>` whose value is `this.state.input`, plus a
   `Set` button that applies the typed number as the new target (still clamped).
   Ignore values that are not numbers.
7. Conditionally render `Heating` when the target is above 72, `Cooling` when it
   is below 68, and `Comfortable` otherwise.

**Setup:** replace `src/App.js` with the provided `starter/App.js`.
**Do not modify App.js.**

**Submit one file:** `Thermostat.js`
