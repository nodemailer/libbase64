'use strict';

module.exports = {
    upgrade: true,
    target: name => {
        // @types/node stays on the 20.x line so the compiler rejects APIs that do
        // not exist on Node 20, the oldest version the test suite runs on
        if (name === '@types/node') {
            return 'minor';
        }
        // typescript-eslint declares a peer range that excludes TypeScript 7
        if (name === 'typescript') {
            return 'minor';
        }
        // fast-check 5 is ESM-only and needs Node 22.12, while the property tests run on
        // Node 20 in CI. 4.x is the last line that runs there
        if (name === 'fast-check') {
            return 'minor';
        }
        return 'latest';
    }
};
