import { PI } from './constants.js';

function calculateCircumference(radius) {
  return 2 * PI * radius;
}

const radius = 5;
console.log(`Circumference of circle with radius ${radius} is ${calculateCircumference(radius)}`);
