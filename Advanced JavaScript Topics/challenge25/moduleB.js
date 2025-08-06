import { greetA } from './moduleA.js';

export function greetB() {
  console.log("Hello from Module B");
}

export function callA() {
  console.log("B is calling A:");
  greetA();
}
