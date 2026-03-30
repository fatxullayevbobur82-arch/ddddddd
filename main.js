// Named imports + alias
import { add as sum, subtract as diff } from './operations.js';

// Default import
import ops from './operations.js';

const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultEl = document.getElementById("result");

// Add
document.getElementById("add").addEventListener("click", () => {
  const a = Number(num1Input.value);
  const b = Number(num2Input.value);
  resultEl.textContent = sum(a, b);
});

// Subtract
document.getElementById("subtract").addEventListener("click", () => {
  const a = Number(num1Input.value);
  const b = Number(num2Input.value);
  resultEl.textContent = diff(a, b);
});

// Multiply
document.getElementById("multiply").addEventListener("click", () => {
  const a = Number(num1Input.value);
  const b = Number(num2Input.value);
  resultEl.textContent = ops.multiply(a, b);
});

// Divide
document.getElementById("divide").addEventListener("click", () => {
  const a = Number(num1Input.value);
  const b = Number(num2Input.value);
  resultEl.textContent = b !== 0 ? ops.divide(a, b) : "Error";
});