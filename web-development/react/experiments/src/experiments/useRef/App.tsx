import { useRef } from 'react';

function App() {
  console.log('App rendered');

  const inputRef = useRef<HTMLInputElement | null>(null);
  const spanRef = useRef<HTMLSpanElement | null>(null);

  function handleSubmit() {
    if (!inputRef.current || !spanRef.current) return;

    spanRef.current.textContent = `Hello, ${inputRef.current.value}`;
  }

  return (
    <>
      <label>
        Name:&nbsp;
        <input type='text' ref={inputRef}></input>
      </label>
      <button onClick={handleSubmit}>Submit</button>
      <span ref={spanRef}></span>
    </>
  );
}

export default App;
