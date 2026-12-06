const test = require('node:test');
const assert = require('node:assert/strict');
const { hasIssuedCard, maskCardNumber } = require('../utils/card-number');

test('a card is issued only when a full card number is present', () => {
  assert.equal(hasIssuedCard('XXXX XXXX XXXX XXXX'), false);
  assert.equal(hasIssuedCard('1234'), false);
  assert.equal(hasIssuedCard('1234 5678 9012'), true);
  assert.equal(hasIssuedCard('4111-1111-1111-1111'), true);
});

test('card number masking keeps only the last four digits visible', () => {
  assert.equal(maskCardNumber('4111 1111 1111 1234'), '•••• •••• •••• 1234');
  assert.equal(maskCardNumber('XXXX XXXX XXXX XXXX'), 'XXXX XXXX XXXX XXXX');
});
