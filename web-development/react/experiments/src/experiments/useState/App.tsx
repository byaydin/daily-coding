import { useState } from 'react';

function createInitialData() {
  return [
    { id: crypto.randomUUID(), name: 'Alex', age: 25 },
    { id: crypto.randomUUID(), name: 'John', age: 18 },
    { id: crypto.randomUUID(), name: 'Sara', age: 26 },
  ];
}

function Form() {
  const [name, setName] = useState('Taylor');
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)}></input>
      <p>Hello, {name}</p>
    </div>
  );
}

export default function App() {
  // if you pass a function to useState,
  // it will be treated as an initializer function.
  const [state, setState] = useState(function () {
    return 0;
  });

  // avoid re-creating the initial state.
  // Although the result of createInitialData is only used for the initial
  // render, you are still calling it in every render.
  // This can be wasteful if it’s creating large arrays
  // or performing expensive calculations.
  // instead you can pass the createInitialData as an initializer function.

  // const [data, setData] = useState(createInitialData()); // 🚩 Bad
  const [data, setData] = useState(createInitialData); // ✅ Good

  // State variable to control form version
  const [formVersion, setFormVersion] = useState(0);

  () => {
    // if you pass a function to the set function,
    // it will be treated as an updater function.
    // you can calculate the next state with the previous state.
    setState((a) => a + 1);

    // if you read the state variable after calling the set state,
    // you will still get the old value
    console.log(state); // 0

    // if the new value you provide is identical to the current state,
    // as determined by an Object.is comparison, react will skill re-rendering the
    // component and its children.
  };

  // update form version
  function handleResetForm() {
    setFormVersion((prev) => prev + 1);
  }

  // You can reset a component’s state by passing a different key to a component
  return (
    <>
      <button onClick={handleResetForm}>Reset Form</button>
      <Form key={formVersion} />
    </>
  );
}
