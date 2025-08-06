import { callB } from './moduleA.js';
import { callA } from './moduleB.js';

callB(); // A is calling B → Hello from Module B
callA(); // B is calling A → Hello from Module A
