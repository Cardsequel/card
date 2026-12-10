const assert = require('node:assert/strict');
const test = require('node:test');
const {
  curatedWalletProviders,
  getProviderDirectory,
  mergeProviders
} = require('../utils/provider-directory');

test('provider directory merges equivalent institution records across sources', () => {
  const providers = mergeProviders([
    [{
      id: 'plaid:123',
      name: 'Café Bank',
      category: 'Bank',
      source: 'Plaid',
      countryCodes: ['GB', 'US']
    }],
    [{
      id: 'gocardless:456',
      name: 'Cafe Bank',
      category: 'Bank',
      source: 'GoCardless',
      countryCodes: ['GB', 'US']
    }]
  ]);

  assert.equal(providers.length, 1);
  assert.deepEqual(providers[0], {
    id: 'cafebank:GB,US',
    name: 'Café Bank',
    categories: ['Bank'],
    sources: ['GoCardless', 'Plaid'],
    countryCodes: ['GB', 'US'],
    logo: null
  });
});

test('provider directory keeps same-name institutions from separate countries distinct', () => {
  const providers = mergeProviders([[
    { name: 'Global Bank', category: 'Bank', source: 'Plaid', countryCodes: ['US'] },
    { name: 'Global Bank', category: 'Bank', source: 'Plaid', countryCodes: ['GB'] }
  ]]);

  assert.equal(providers.length, 2);
  assert.deepEqual(providers.map(provider => provider.countryCodes), [['GB'], ['US']]);
});

test('curated directory includes institutions from ASEAN, India, and the Middle East', () => {
  const expectedProviders = [
    ['DBS Bank', 'SG'],
    ['Maybank', 'MY'],
    ['Bank Central Asia (BCA)', 'ID'],
    ['Bangkok Bank', 'TH'],
    ['BDO Unibank', 'PH'],
    ['Vietcombank', 'VN'],
    ['ABA Bank', 'KH'],
    ['KBZ Bank', 'MM'],
    ['Bank Islam Brunei Darussalam (BIBD)', 'BN'],
    ['Banco Nacional de Comercio de Timor-Leste (BNCTL)', 'TL'],
    ['HDFC Bank', 'IN'],
    ['Emirates NBD', 'AE'],
    ['Al Rajhi Bank', 'SA'],
    ['Bank Muscat', 'OM'],
    ['Bank of Palestine', 'PS']
  ];

  for (const [name, countryCode] of expectedProviders) {
    assert.ok(
      curatedWalletProviders.some(provider =>
        provider.name === name && provider.countryCodes.includes(countryCode)
      ),
      `${name} should be listed for ${countryCode}`
    );
  }
});

test('provider directory reports missing API configuration with visible partial entries', async () => {
  const names = ['PLAID_CLIENT_ID', 'PLAID_SECRET', 'GOCARDLESS_SECRET_ID', 'GOCARDLESS_SECRET_KEY'];
  const previousValues = names.map(name => process.env[name]);
  names.forEach(name => delete process.env[name]);

  try {
    await assert.rejects(getProviderDirectory(), error => {
      assert.equal(error.status, 503);
      assert.match(error.message, /directory is incomplete/i);
      assert.ok(Array.isArray(error.providers));
      assert.ok(error.providers.length > 0);
      return true;
    });
  } finally {
    names.forEach((name, index) => {
      if (previousValues[index] === undefined) {
        delete process.env[name];
      } else {
        process.env[name] = previousValues[index];
      }
    });
  }
});
