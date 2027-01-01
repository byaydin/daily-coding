import Counter from './Counter';
import RandomNumber from './RandomNumber';

export default function App() {
  const counterCompJSX = '<Counter />';
  const RandomNumberJSX = '<RandomNumber />';

  return (
    <>
      <h1>What is an impure component?</h1>
      <p>
        React assumes that every component you write is a pure function. This
        means that React components you write must always return the same JSX
        given the same inputs (props, state, and context). Components breaking
        this rule behave unpredictably and cause bugs. The following are
        examples of impure components
      </p>

      <h2>
        Impure Counter <code>{counterCompJSX}</code>
      </h2>
      <Counter />
      <Counter />
      <Counter />
      <hr></hr>

      <h2>
        Impure Random Number <code>{RandomNumberJSX}</code>
      </h2>
      <RandomNumber />
      <RandomNumber />
      <RandomNumber />
      <hr></hr>
    </>
  );
}
