function getCardNumberDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

function maskCardNumber(value) {
  const digits = getCardNumberDigits(value);
  if (digits.length < 4) {
    return 'XXXX XXXX XXXX XXXX';
  }

  return `•••• •••• •••• ${digits.slice(-4)}`;
}

function hasIssuedCard(value) {
  return getCardNumberDigits(value).length >= 12;
}

module.exports = {
  hasIssuedCard,
  maskCardNumber
};
