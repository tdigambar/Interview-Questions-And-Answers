'use strict';

const fs = require('fs/promises');
const os = require('os');
const path = require('path');

/**
 * Asynchronous file I/O. fs/promises calls run on libuv's thread pool; the
 * main thread stays free to run other JavaScript while they are pending.
 */

console.log('=== Async I/O Demo ===\n');

async function main () {
  // A unique directory under the OS temp folder (works on Windows, macOS, Linux)
  const demoDir = await fs.mkdtemp(path.join(os.tmpdir(), 'libuv-async-demo-'));
  const demoFile = path.join(demoDir, 'demo.txt');

  try {
    console.log('1. Writing a file...');
    await fs.writeFile(demoFile, `Created at: ${new Date().toISOString()}\n`.repeat(1000));

    // Show that the main thread keeps running while the read is pending
    console.log('2. Reading the file while the main thread keeps working...');
    let ticks = 0;
    const ticker = setInterval(() => { ticks++; }, 1);
    const content = await fs.readFile(demoFile, 'utf8');
    clearInterval(ticker);
    console.log(`   read ${content.length} characters (timer ticked ${ticks} time(s) meanwhile)`);

    console.log('3. File stats...');
    const stats = await fs.stat(demoFile);
    console.log(`   size: ${stats.size} bytes, isFile: ${stats.isFile()}`);

    console.log('4. Listing the directory...');
    console.log('   files:', await fs.readdir(demoDir));

    console.log('5. Running several operations concurrently with Promise.all...');
    const start = process.hrtime.bigint();
    const [text, info, entries] = await Promise.all([
      fs.readFile(demoFile, 'utf8'),
      fs.stat(demoFile),
      fs.readdir(demoDir)
    ]);
    const elapsedMs = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(`   done in ${elapsedMs.toFixed(2)}ms:`, {
      characters: text.length,
      size: info.size,
      entries: entries.length
    });

    console.log('6. Error handling: reading a missing file...');
    await fs.readFile(path.join(demoDir, 'missing.txt')).catch((error) => {
      console.log(`   caught ${error.code}: ${error.message}`);
    });
  } finally {
    // Always clean up, even if a step above threw
    await fs.rm(demoDir, { recursive: true, force: true });
    console.log('\n7. Temp directory removed');
  }

  console.log('\n=== Async I/O Demo completed ===');
}

main().catch((error) => {
  console.error('Async I/O demo failed:', error);
  process.exitCode = 1;
});
