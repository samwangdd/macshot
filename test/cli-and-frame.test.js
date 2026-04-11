const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const repoRoot = path.resolve(__dirname, '..');
const cliPath = path.join(repoRoot, 'dist', 'cli.js');
const { generateFrameSvg, getTitleBarHeight } = require(path.join(
  repoRoot,
  'dist',
  'frame.js'
));

function runNode(args) {
  return execFileSync(process.execPath, args, {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

function sha1(filePath) {
  return execFileSync('shasum', [filePath], {
    cwd: repoRoot,
    encoding: 'utf8',
  }).split(' ')[0];
}

test('batch mode uses the requested theme instead of falling back to config/default', () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'macshot-batch-test-'));
  const singleOcean = path.join(tempDir, 'single-ocean.png');
  const singleSonoma = path.join(tempDir, 'single-sonoma.png');
  const batchDir = path.join(tempDir, 'batch');

  runNode([cliPath, 'test-input.png', '--theme', 'ocean', '-o', singleOcean]);
  runNode([cliPath, 'test-input.png', '--theme', 'sonoma', '-o', singleSonoma]);
  runNode([cliPath, 'batch', 'test-input.png', '--theme', 'ocean', '--out-dir', batchDir]);

  const batchOutput = path.join(batchDir, 'test-input-macshot.png');

  assert.ok(fs.existsSync(batchOutput));
  assert.equal(sha1(batchOutput), sha1(singleOcean));
  assert.notEqual(sha1(batchOutput), sha1(singleSonoma));
});

test('frame SVG uses doubled title bar height and traffic light radius', () => {
  const svg = generateFrameSvg({
    width: 1200,
    height: 900,
    radius: 16,
    dark: false,
    title: 'preview',
    shadow: false,
  });

  assert.equal(getTitleBarHeight(), 76);
  assert.match(svg, /r="12"/);
  assert.match(svg, /height="77"/);
});
