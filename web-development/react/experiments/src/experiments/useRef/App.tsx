import { useState, useRef } from 'react';

function App() {
  const [, forceRender] = useState(0);
  const countRef = useRef(0);

  countRef.current++;

  console.log(countRef);

  return (
    <>
      <button
        onClick={() => {
          forceRender((prev) => prev + 1);
        }}
      >
        Rerender Component: {countRef.current}
      </button>
    </>
  );
}

export default App;
