#!/usr/bin/env node
'use strict';
const { resolve } = require('path');
const cli = require(resolve(__dirname, '..', 'dist', 'cli.js'));
Promise.resolve(cli.run()).catch((err) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`❌ Error: ${message}`);
  process.exit(1);
});
