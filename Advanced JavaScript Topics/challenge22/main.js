const mathCommon = require('./mathCommonJS.js');
console.log("CommonJS Add:", mathCommon.add(5, 3));        // 8
console.log("CommonJS Subtract:", mathCommon.subtract(5, 3)); // 2

import { add, subtract } from './mathES6.js';
console.log("ES6 Add:", add(5, 3));         // 8
console.log("ES6 Subtract:", subtract(5, 3));  // 2
