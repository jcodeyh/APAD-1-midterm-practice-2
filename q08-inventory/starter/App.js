// App.js — PROVIDED DRIVER. Do not modify this file.
import React from 'react';
import Inventory from './Inventory';

const initialItems = {
  'Water Bottle': 10,
  'Lunch Box': 15,
  'School Bag': 2,
};

function App() {
  return (
    <div className="App">
      <h1>Inventory</h1>
      <Inventory initialItems={initialItems} />
    </div>
  );
}

export default App;
