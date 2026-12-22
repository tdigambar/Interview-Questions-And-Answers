'use strict';

const crypto = require('crypto');
const { promisify } = require('util');

const pbkdf2 = promisify(crypto.pbkdf2);

/**
 * The libuv thread pool (default 4 threads, set with UV_THREADPOOL_SIZE, max 1024).
 *
 * Runs on the pool:     fs.*, dns.lookup, crypto.pbkdf2 / scrypt / randomBytes, zlib
 * Does NOT use the pool: TCP/UDP sockets and pipes (the OS notifies libuv via
 *                        epoll / kqueue / IOCP), timers, and plain JavaScript.
 *
 * Plain JavaScript loops, even inside a Promise executor, run on the main thread.
 * For CPU-bound JavaScript use worker_threads (see programs.md).
 *
 * Try different pool sizes:
 *   macOS/Linux:  UV_THREADPOOL_SIZE=1 npm run thread-pool
 *   PowerShell:   $env:UV_THREADPOOL_SIZE = 1; npm run thread-pool
 */

const TASKS = 8;
const ITERATIONS = 200000;

console.log('=== Thread Pool Demo ===\n');
console.log(`UV_THREADPOOL_SIZE: ${process.env.UV_THREADPOOL_SIZE || 'not set (default 4)'}`);
console.log(`Node.js ${process.version} on ${process.platform}/${process.arch}\n`);

function hashOnce (label) {
  const start = Date.now();
  return pbkdf2('password', 'salt', ITERATIONS, 64, 'sha512').then(() => {
    console.log(`   ${label} finished after ${Date.now() - start}ms`);
  });
}

async function main () {
  console.log('1. One async pbkdf2 call (baseline, runs on one pool thread)');
  await hashOnce('task 1');

  console.log(`\n2. ${TASKS} async pbkdf2 calls started together`);
  console.log('   With 4 threads they finish in two waves; with 8+ threads in one wave.');
  const batchStart = Date.now();
  await Promise.all(Array.from({ length: TASKS }, (_, i) => hashOnce(`task ${i + 1}`)));
  console.log(`   all ${TASKS} finished after ${Date.now() - batchStart}ms`);

  console.log('\n3. Sync vs async: is the main thread free while hashing?');
  let ticks = 0;
  const ticker = setInterval(() => { ticks++; }, 5);
  await pbkdf2('password', 'salt', ITERATIONS * 2, 64, 'sha512');
  const asyncTicks = ticks;
  ticks = 0;
  crypto.pbkdf2Sync('password', 'salt', ITERATIONS * 2, 64, 'sha512');
  // pbkdf2Sync blocked the loop, so the interval could not fire during it
  const syncTicks = ticks;
  clearInterval(ticker);
  console.log(`   async pbkdf2: timer fired ${asyncTicks} time(s) while it ran`);
  console.log(`   pbkdf2Sync:   timer fired ${syncTicks} time(s) while it ran (loop was blocked)`);

  console.log('\n=== Thread Pool Demo completed ===');
}

main().catch((error) => {
  console.error('Thread pool demo failed:', error);
  process.exitCode = 1;
});
