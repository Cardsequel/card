const assert = require('node:assert/strict');
const test = require('node:test');

test('provider directory loads at least 500 API banks and merges wallet brands', async t => {
  const environmentNames = [
    'PLAID_ENV',
    'PLAID_CLIENT_ID',
    'PLAID_SECRET',
    'GOCARDLESS_SECRET_ID',
    'GOCARDLESS_SECRET_KEY',
    'PROVIDER_LOGOS_AUTHORIZED'
  ];
  const previousEnvironment = environmentNames.map(name => process.env[name]);
  const previousFetch = global.fetch;

  process.env.PLAID_ENV = 'sandbox';
  process.env.PLAID_CLIENT_ID = 'test-client-id';
  process.env.PLAID_SECRET = 'test-secret';
  process.env.GOCARDLESS_SECRET_ID = 'test-secret-id';
  process.env.GOCARDLESS_SECRET_KEY = 'test-secret-key';
  process.env.PROVIDER_LOGOS_AUTHORIZED = 'true';

  global.fetch = async (url, options) => {
    const parsedUrl = new URL(url);
    if (parsedUrl.pathname === '/institutions/get') {
      const requestBody = JSON.parse(options.body);
      assert.equal(requestBody.count, 500);
      assert.equal(requestBody.options.include_optional_metadata, true);
      assert.deepEqual(requestBody.country_codes, [
        'US', 'GB', 'ES', 'NL', 'FR', 'IE', 'CA', 'DE', 'IT', 'PL',
        'DK', 'NO', 'SE', 'EE', 'LT', 'LV', 'PT', 'BE', 'AT', 'FI'
      ]);
      return Response.json({
        institutions: Array.from({ length: 500 }, (_, index) => ({
          institution_id: `test-${index}`,
          name: `Test Bank ${index}`,
          country_codes: ['US'],
          logo: 'iVBORw0KGgo='
        }))
      });
    }

    if (parsedUrl.pathname.endsWith('/token/new/')) {
      return Response.json({ refresh: 'test-refresh-token' });
    }
    if (parsedUrl.pathname.endsWith('/token/refresh/')) {
      return Response.json({ access: 'test-access-token' });
    }
    if (parsedUrl.pathname.endsWith('/institutions/')) {
      const country = parsedUrl.searchParams.get('country');
      if (country === 'gb') {
        return Response.json([{
            id: 'gocardless-test',
            name: 'GoCardless Test Bank',
            countries: ['GB'],
            logo: 'https://storage.googleapis.com/gc-prd-institution_icons-production/UK/PNG/test.png'
          }]);
      }
      if (country === 'de') {
        return Response.json([{
          id: 'untrusted-logo',
          name: 'Untrusted Logo Bank',
          countries: ['DE'],
          logo: 'https://example.invalid/logo.png'
        }]);
      }
      return Response.json([]);
    }

    throw new Error(`Unexpected directory endpoint: ${parsedUrl.pathname}`);
  };

  t.after(() => {
    global.fetch = previousFetch;
    environmentNames.forEach((name, index) => {
      if (previousEnvironment[index] === undefined) {
        delete process.env[name];
      } else {
        process.env[name] = previousEnvironment[index];
      }
    });
  });

  const { getProviderDirectory } = require('../utils/provider-directory');
  const providers = await getProviderDirectory();

  assert.ok(providers.length >= 500);
  const plaidProvider = providers.find(provider => provider.name === 'Test Bank 0');
  assert.ok(plaidProvider && plaidProvider.sources.includes('Plaid'));
  assert.equal(plaidProvider.logo, 'data:image/png;base64,iVBORw0KGgo=');
  const goCardlessProvider = providers.find(provider => provider.name === 'GoCardless Test Bank');
  assert.equal(goCardlessProvider.logo, 'https://storage.googleapis.com/gc-prd-institution_icons-production/UK/PNG/test.png');
  const untrustedLogoProvider = providers.find(provider => provider.name === 'Untrusted Logo Bank');
  assert.equal(untrustedLogoProvider.logo, null);
  assert.ok(providers.some(provider => provider.name === 'PayPal' && provider.categories.includes('Digital wallet / payment service')));
  assert.ok(providers.some(provider => provider.name === 'Wise'));
});
