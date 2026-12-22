'use strict';

/**
 * Basic event loop demonstration.
 *
 * Guaranteed order (CommonJS):
 *   synchronous code -> process.nextTick queue -> Promise microtasks -> event loop phases
 *
 * NOT guaranteed: setTimeout(0) vs setImmediate when both are scheduled from the
 * main module. It depends on how fast the process reaches the first loop
 * iteration. Inside an I/O callback, setImmediate always runs first.
 */

const fs = require('fs');

console.log('=== Event Loop Basic Demo ===\n');

console.log('1. Synchronous code runs first');

setTimeout(() => console.log('5. setTimeout(0) - Timers phase (order vs setImmediate varies here)'), 0);

setImmediate(() => console.log('6. setImmediate - Check phase (order vs setTimeout(0) varies here)'));

Promise.resolve().then(() => console.log('4. Promise.then - microtask, runs after the nextTick queue'));

process.nextTick(() => console.log('3. process.nextTick - runs before promise microtasks'));

console.log('2. More synchronous code - end of the main script\n');

// Inside an I/O callback the order IS deterministic: the loop is in the Poll
// phase, so the Check phase (setImmediate) comes before the next Timers phase.
setTimeout(() => {
  console.log('\n--- Inside an I/O callback ---');
  fs.readFile(__filename, () => {
    setTimeout(() => console.log('8. setTimeout(0) - runs on the next loop iteration'), 0);
    setImmediate(() => console.log('7. setImmediate - always first inside an I/O callback'));
  });
}, 50);

setTimeout(() => console.log('\n=== Demo completed ==='), 200);
