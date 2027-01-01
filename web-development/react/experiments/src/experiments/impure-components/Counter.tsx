// This is an impure component 🚩

let count = 0;

export default function Counter() {
  count++;

  return <div>{count}</div>;
}
