import test from 'node:test';
import assert from 'node:assert/strict';
import { isThirdPartyExtensionError } from './extensionErrorGuard';

test('isThirdPartyExtensionError identifies chrome-extension fetch patch errors', () => {
  assert.equal(
    isThirdPartyExtensionError({
      filename: 'chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/executors/200.js',
      message: 'TypeError: Cannot set property fetch of #<Window> which has only a getter',
    }),
    true,
  );

  assert.equal(
    isThirdPartyExtensionError({
      filename: '',
      message: 'TypeError: Cannot set property fetch of #<Window> which has only a getter',
      error: {
        stack:
          'TypeError: Cannot set property fetch of #<Window> which has only a getter\n    at chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/executors/200.js:1:1090',
      },
    }),
    true,
  );
});

test('isThirdPartyExtensionError does not suppress genuine application errors', () => {
  assert.equal(
    isThirdPartyExtensionError({
      filename: 'http://localhost:3000/src/App.tsx',
      message: 'TypeError: Cannot read properties of undefined',
      error: {
        stack: 'TypeError: Cannot read properties of undefined\n    at App (http://localhost:3000/src/App.tsx:42:10)',
      },
    }),
    false,
  );
});
