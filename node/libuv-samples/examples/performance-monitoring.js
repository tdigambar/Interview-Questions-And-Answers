'use strict';

const { performance } = require('perf_hooks');

/**
 * Event loop health monitoring:
 *  - lag: a 10ms timer that records how late it fires (a late timer means the
 *    loop was busy). In production, perf_hooks.monitorEventLoopDelay() collects
 *    the same kind of data in a histogram. A plain timer is used here so the
 *    numbers are easy to read.
 *  - performance.eventLoopUtilization(): fraction of time the loop was busy
 */

console.log('=== Performance Monitoring Demo ===\n');

const INTERVAL_MS = 10;
let lags = [];
let expected = 0;
let lagTimer;
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1);
const sleep = (delay) => new Promise((resolve) => setTimeout(resolve, delay));

let lastElu = performance.eventLoopUtilization();

function report (label) {
  const elu = performance.eventLoopUtilization(lastElu);
  lastElu = performance.eventLoopUtilization();
  const memory = process.memoryUsage();
  console.log(`\n${label}`);
  const mean = lags.reduce((sum, lag) => sum + lag, 0) / (lags.length || 1);
  console.log(`   timer lag: mean ${mean.toFixed(1)}ms, max ${Math.max(0, ...lags).toFixed(1)}ms (${lags.length} samples)`);
  console.log(`   loop utilization: ${(elu.utilization * 100).toFixed(0)}%`);
  console.log(`   heap used: ${mb(memory.heapUsed)} MB, rss: ${mb(memory.rss)} MB`);
  lags = [];
}

async function main () {
  expected = performance.now() + INTERVAL_MS;
  lagTimer = setInterval(() => {
    const now = performance.now();
    lags.push(Math.max(0, now - expected));
    expected = now + INTERVAL_MS;
  }, INTERVAL_MS);

  await sleep(300);
  report('1. Idle (the loop is almost never busy)');

  const retained = [];
  for (let i = 0; i < 200; i++) retained.push(new Array(10000).fill(i));
  await sleep(300);
  report('2. After allocating ~16 MB of arrays');

  const blockStart = Date.now();
  while (Date.now() - blockStart < 200) { /* CPU-bound work blocks the loop */ }
  await sleep(100);
  report('3. After blocking the loop for 200ms (note the max lag)');

  retained.length = 0;
  await sleep(300);
  report('4. After releasing the arrays (heap shrinks only after GC runs)');

  clearInterval(lagTimer);
  console.log('\nThe lag timer is cleared, so the process exits on its own.');
  console.log('=== Performance Monitoring Demo completed ===');
}

main().catch((error) => {
  console.error('Performance demo failed:', error);
  process.exitCode = 1;
});
