import { handleUserInput } from './input.js';

handleUserInput("username", (value) => {
  const output = document.getElementById("output");
  output.textContent = `You typed: ${value}`;
});
