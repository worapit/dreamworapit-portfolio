#!/usr/bin/env node
// Generates public/worapit-resume.pdf from /resume-print. React stays the
// single source of truth — this script only captures it, never edits
// content by hand. Next 16 only allows one `next dev` per project
// (locked by project dir, not port), so if one's already running we reuse
// it instead of spawning a second one; only start our own if none is up,
// and only kill the one we started.

const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

const PORT = 3000;
const URL = `http://localhost:${PORT}/resume-print`;
const OUT = path.join(__dirname, '..', 'public', 'worapit-resume.pdf');

async function isUp(url) {
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

function waitForServer(url, timeoutMs = 60000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    (async function poll() {
      if (Date.now() - start > timeoutMs) return reject(new Error('Timed out waiting for dev server'));
      if (await isUp(url)) return resolve();
      setTimeout(poll, 300);
    })();
  });
}

async function main() {
  let server = null;

  if (await isUp(URL)) {
    console.log('Reusing already-running dev server...');
  } else {
    console.log('Starting Next.js dev server...');
    server = spawn('npx', ['next', 'dev', '-p', String(PORT)], {
      stdio: 'pipe',
      shell: process.platform === 'win32',
    });
    server.stderr.on('data', (d) => process.stderr.write(d));
    await waitForServer(URL);
  }

  try {
    console.log('Server ready — generating PDF...');

    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.emulateMedia({ media: 'print' });
    await page.pdf({
      path: OUT,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
    });
    await browser.close();

    console.log(`Resume generated at ${OUT}`);
  } finally {
    server?.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
