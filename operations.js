// Named exports
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

// Default export
export default {
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b
};