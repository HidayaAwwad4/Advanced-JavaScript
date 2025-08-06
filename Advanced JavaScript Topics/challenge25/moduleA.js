import { greetB } from './moduleB.js';

export function greetA() {
  console.log("Hello from Module A");
}

export function callB() {
  console.log("A is calling B:");
  greetB();
}
