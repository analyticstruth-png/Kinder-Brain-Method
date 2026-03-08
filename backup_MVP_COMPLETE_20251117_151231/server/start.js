// start.js - Simple CommonJS launcher
require('ts-node').register({
  transpileOnly: true,
  compilerOptions: {
    module: 'CommonJS'
  }
});

require('./index.ts');