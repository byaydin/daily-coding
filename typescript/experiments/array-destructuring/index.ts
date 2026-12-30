const fruits = ['apple', 'banana', 'orange', 'coconut'];

// extracting items
const [apple, banana, ...rest] = fruits;
console.log('extracted result:', apple, banana, ...rest);

// swapping items
if (fruits[0] && fruits[1]) {
  [fruits[0], fruits[1]] = [fruits[1], fruits[0]];

  console.log('swapped result:', fruits);
}
