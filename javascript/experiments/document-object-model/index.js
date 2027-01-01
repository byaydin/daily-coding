const myButton = document.getElementById('my-button');

const debounced = debounce(() => {
  myButton.textContent = 'Click me 😃';
}, 3000);

myButton.addEventListener('click', () => {
  myButton.textContent = 'Stop it! 😬';

  debounced();
});

function debounce(callback, delay) {
  let timeout;

  return (...args) => {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}
