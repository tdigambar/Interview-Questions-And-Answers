'use strict';

/**
 * Event loop phases (libuv), in order of each iteration:
 *   1. timers             setTimeout / setInterval callbacks
 *   2. pending callbacks  some deferred system callbacks (e.g. certain TCP errors)
 *   3. idle, prepare      internal use only
 *   4. poll               new I/O events and their callbacks (fs, network)
 *   5. check              setImmediate callbacks
 *   6. close callbacks    e.g. socket.on('close')
 * process.nextTick and promise microtasks run between callbacks, not as a phase.
 */

const fs = require('fs');
const net = require('net');

console.log('=== Event Loop Phases Demo ===\n');

function demoPhaseOrder () {
  return new Promise((resolve) => {
    console.log('--- Phase order inside one I/O callback ---');
    fs.readFile(__filename, () => {
      console.log('poll:   fs.readFile callback');
      setTimeout(() => console.log('timers: setTimeout(0), next iteration'), 0);
      setImmediate(() => console.log('check:  setImmediate, same iteration, after poll'));
      process.nextTick(() => console.log('tick:   process.nextTick, right after this callback'));
      Promise.resolve().then(() => console.log('micro:  promise, after nextTick'));
      // Resolve after the timers phase of the next iteration
      setTimeout(resolve, 50);
    });
  });
}

function demoCloseCallbacks () {
  return new Promise((resolve) => {
    console.log('\n--- Close callbacks phase ---');
    const server = net.createServer((socket) => socket.end());
    server.listen(0, '127.0.0.1', () => {
      const client = net.connect(server.address().port, '127.0.0.1');
      client.on('close', () => {
        console.log('close:  socket "close" event');
        server.close(resolve);
      });
      client.resume();
    });
  });
}

async function demoBlocking () {
  console.log('\n--- Blocking the event loop delays timers ---');
  const scheduled = Date.now();
  const lateness = await new Promise((resolve) => {
    setTimeout(() => resolve(Date.now() - scheduled), 50);
    // Synchronous busy loop: nothing else can run for 200ms
    const start = Date.now();
    while (Date.now() - start < 200) { /* block */ }
  });
  console.log(`setTimeout(50) fired after ${lateness}ms because the loop was blocked for 200ms`);

  console.log('\n--- Yielding with setImmediate keeps the loop responsive ---');
  const ticks = [];
  const timer = setInterval(() => ticks.push(Date.now()), 10);
  let chunks = 0;
  await new Promise((resolve) => {
    const work = () => {
      const start = Date.now();
      while (Date.now() - start < 20) { /* 20ms slice of work */ }
      if (++chunks < 10) setImmediate(work);
      else resolve();
    };
    work();
  });
  clearInterval(timer);
  console.log(`10 slices of work ran and the timer still fired ${ticks.length} times in between`);
}

(async () => {
  await demoPhaseOrder();
  await demoCloseCallbacks();
  await demoBlocking();
  console.log('\n=== Event Loop Phases Demo completed ===');
})();
