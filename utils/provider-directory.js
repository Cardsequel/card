const PLAID_COUNTRY_CODES = [
  'US', 'GB', 'ES', 'NL', 'FR', 'IE', 'CA', 'DE', 'IT', 'PL',
  'DK', 'NO', 'SE', 'EE', 'LT', 'LV', 'PT', 'BE', 'AT', 'FI'
];

const GOCARDLESS_COUNTRY_CODES = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
  'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU',
  'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB'
];

const walletNames = [
  'PayPal',
  'Wise',
  'Payoneer',
  'Skrill',
  'Neteller',
  'Revolut',
  'Cash App',
  'Venmo',
  'Zelle',
  'Apple Pay',
  'Google Pay',
  'Samsung Wallet',
  'Alipay',
  'WeChat Pay',
  'Paytm',
  'PhonePe',
  'Mercado Pago',
  'M-Pesa',
  'Airtel Money',
  'MTN MoMo',
  'Orange Money',
  'Chipper Cash',
  'OPay',
  'PalmPay',
  'Paga',
  'Flutterwave',
  'Paystack',
  'Remitly',
  'WorldRemit',
  'Western Union',
  'MoneyGram',
  'AstroPay',
  'Advcash',
  'Perfect Money',
  'WebMoney',
  'Payeer',
  'EcoCash',
  'JazzCash',
  'Easypaisa',
  'GCash',
  'Maya',
  'GrabPay',
  'ShopeePay',
  'GoPay',
  'DANA',
  'OVO',
  "Touch 'n Go eWallet",
  'Boost',
  'TrueMoney',
  'Papara',
  'Paysera',
  'Monese',
  'International Global Pay',
  'Global Business Pay',
  'Instant wallet Pay',
  'Nexa Global Pay',
  'Insta Merchant Pay',
  'Universal Business Pay',
  'Advanced IWPS',
  'Staxeblock USDT',
  'Global Swift Pay',
  'Global Swift US',
  'Freedom Pay',
  'Quick wallet Pay'
];

const walletCountryCodes = {
  Paytm: ['IN'],
  PhonePe: ['IN'],
  Alipay: ['CN'],
  'WeChat Pay': ['CN'],
  GCash: ['PH'],
  Maya: ['PH'],
  GrabPay: ['SG', 'MY', 'PH', 'TH', 'VN'],
  ShopeePay: ['ID', 'MY', 'PH', 'SG', 'TH', 'VN'],
  GoPay: ['ID'],
  DANA: ['ID'],
  OVO: ['ID'],
  "Touch 'n Go eWallet": ['MY'],
  Boost: ['MY'],
  TrueMoney: ['TH'],
  Papara: ['TR']
};

const regionalProviders = [
  ['DBS Bank', 'SG'],
  ['OCBC Bank', 'SG'],
  ['UOB', 'SG'],
  ['Standard Chartered Singapore', 'SG'],
  ['Trust Bank Singapore', 'SG'],
  ['GXS Bank', 'SG'],
  ['MariBank', 'SG'],
  ['DBS PayLah!', 'SG', 'Digital wallet / payment service'],
  ['NETS', 'SG', 'Digital wallet / payment service'],
  ['Maybank', 'MY'],
  ['CIMB Bank Malaysia', 'MY'],
  ['Public Bank Berhad', 'MY'],
  ['RHB Bank', 'MY'],
  ['Hong Leong Bank', 'MY'],
  ['AmBank', 'MY'],
  ['Bank Islam Malaysia', 'MY'],
  ['Bank Rakyat', 'MY'],
  ['MAE', 'MY', 'Digital wallet / payment service'],
  ['Setel', 'MY', 'Digital wallet / payment service'],
  ['Bank Central Asia (BCA)', 'ID'],
  ['Bank Mandiri', 'ID'],
  ['Bank Rakyat Indonesia (BRI)', 'ID'],
  ['Bank Negara Indonesia (BNI)', 'ID'],
  ['CIMB Niaga', 'ID'],
  ['Bank Syariah Indonesia (BSI)', 'ID'],
  ['Bank Danamon', 'ID'],
  ['Bank Permata', 'ID'],
  ['LinkAja', 'ID', 'Digital wallet / payment service'],
  ['Jenius', 'ID', 'Digital wallet / payment service'],
  ['blu by BCA', 'ID', 'Digital wallet / payment service'],
  ['Bangkok Bank', 'TH'],
  ['Kasikornbank', 'TH'],
  ['Siam Commercial Bank (SCB)', 'TH'],
  ['Krungthai Bank', 'TH'],
  ['Bank of Ayudhya (Krungsri)', 'TH'],
  ['TMBThanachart Bank', 'TH'],
  ['K PLUS', 'TH', 'Digital wallet / payment service'],
  ['Paotang', 'TH', 'Digital wallet / payment service'],
  ['BDO Unibank', 'PH'],
  ['Bank of the Philippine Islands (BPI)', 'PH'],
  ['Metrobank', 'PH'],
  ['Land Bank of the Philippines', 'PH'],
  ['UnionBank of the Philippines', 'PH'],
  ['Rizal Commercial Banking Corporation (RCBC)', 'PH'],
  ['Security Bank', 'PH'],
  ['Coins.ph', 'PH', 'Digital wallet / payment service'],
  ['Vietcombank', 'VN'],
  ['BIDV', 'VN'],
  ['VietinBank', 'VN'],
  ['Agribank', 'VN'],
  ['Techcombank', 'VN'],
  ['VPBank', 'VN'],
  ['MB Bank', 'VN'],
  ['Asia Commercial Bank (ACB)', 'VN'],
  ['Sacombank', 'VN'],
  ['MoMo', 'VN', 'Digital wallet / payment service'],
  ['ZaloPay', 'VN', 'Digital wallet / payment service'],
  ['Viettel Money', 'VN', 'Digital wallet / payment service'],
  ['ABA Bank', 'KH'],
  ['ACLEDA Bank', 'KH'],
  ['Canadia Bank', 'KH'],
  ['Wing Bank', 'KH'],
  ['Bakong', 'KH', 'Digital wallet / payment service'],
  ['Banque Pour Le Commerce Exterieur Lao (BCEL)', 'LA'],
  ['LaoVietBank', 'LA'],
  ['Joint Development Bank (JDB)', 'LA'],
  ['Lao Development Bank', 'LA'],
  ['M Money', 'LA', 'Digital wallet / payment service'],
  ['KBZ Bank', 'MM'],
  ['AYA Bank', 'MM'],
  ['CB Bank', 'MM'],
  ['Wave Money', 'MM', 'Digital wallet / payment service'],
  ['Bank Islam Brunei Darussalam (BIBD)', 'BN'],
  ['Baiduri Bank', 'BN'],
  ['Perbadanan Tabung Amanah Islam Brunei (TAIB)', 'BN'],
  ['Pocket', 'BN', 'Digital wallet / payment service'],
  ['Banco Nacional de Comercio de Timor-Leste (BNCTL)', 'TL'],
  ['Banco Nacional Ultramarino (BNU)', 'TL'],
  ['State Bank of India', 'IN'],
  ['HDFC Bank', 'IN'],
  ['ICICI Bank', 'IN'],
  ['Axis Bank', 'IN'],
  ['Kotak Mahindra Bank', 'IN'],
  ['Punjab National Bank', 'IN'],
  ['Bank of Baroda', 'IN'],
  ['Canara Bank', 'IN'],
  ['Union Bank of India', 'IN'],
  ['IDFC FIRST Bank', 'IN'],
  ['IndusInd Bank', 'IN'],
  ['Yes Bank', 'IN'],
  ['Federal Bank', 'IN'],
  ['RBL Bank', 'IN'],
  ['AU Small Finance Bank', 'IN'],
  ['Bandhan Bank', 'IN'],
  ['Bank of India', 'IN'],
  ['Indian Bank', 'IN'],
  ['BHIM UPI', 'IN', 'Digital wallet / payment service'],
  ['Amazon Pay', 'IN', 'Digital wallet / payment service'],
  ['CRED', 'IN', 'Digital wallet / payment service'],
  ['MobiKwik', 'IN', 'Digital wallet / payment service'],
  ['Freecharge', 'IN', 'Digital wallet / payment service'],
  ['Airtel Payments Bank', 'IN'],
  ['Jio Payments Bank', 'IN'],
  ['Fino Payments Bank', 'IN'],
  ['India Post Payments Bank', 'IN'],
  ['Emirates NBD', 'AE'],
  ['First Abu Dhabi Bank', 'AE'],
  ['Abu Dhabi Commercial Bank', 'AE'],
  ['Dubai Islamic Bank', 'AE'],
  ['Mashreq Bank', 'AE'],
  ['RAKBANK', 'AE'],
  ['Wio Bank', 'AE'],
  ['e& money', 'AE', 'Digital wallet / payment service'],
  ['Careem Pay', 'AE', 'Digital wallet / payment service'],
  ['Payit', 'AE', 'Digital wallet / payment service'],
  ['Saudi National Bank (SNB)', 'SA'],
  ['Al Rajhi Bank', 'SA'],
  ['Riyad Bank', 'SA'],
  ['Saudi Awwal Bank (SAB)', 'SA'],
  ['Banque Saudi Fransi', 'SA'],
  ['Alinma Bank', 'SA'],
  ['stc pay', 'SA', 'Digital wallet / payment service'],
  ['urpay', 'SA', 'Digital wallet / payment service'],
  ['Qatar National Bank (QNB)', 'QA'],
  ['Commercial Bank of Qatar', 'QA'],
  ['Doha Bank', 'QA'],
  ['Qatar Islamic Bank', 'QA'],
  ['Ooredoo Money', 'QA', 'Digital wallet / payment service'],
  ['National Bank of Kuwait', 'KW'],
  ['Kuwait Finance House', 'KW'],
  ['Boubyan Bank', 'KW'],
  ['Gulf Bank', 'KW'],
  ['KNET', 'KW', 'Digital wallet / payment service'],
  ['National Bank of Bahrain', 'BH'],
  ['Bank ABC', 'BH'],
  ['Al Salam Bank', 'BH'],
  ['ila Bank', 'BH'],
  ['BenefitPay', 'BH', 'Digital wallet / payment service'],
  ['Bank Muscat', 'OM'],
  ['Bank Dhofar', 'OM'],
  ['National Bank of Oman', 'OM'],
  ['Thawani Pay', 'OM', 'Digital wallet / payment service'],
  ['National Bank of Egypt', 'EG'],
  ['Banque Misr', 'EG'],
  ['Commercial International Bank (CIB)', 'EG'],
  ['Banque du Caire', 'EG'],
  ['AlexBank', 'EG'],
  ['Fawry', 'EG', 'Digital wallet / payment service'],
  ['Vodafone Cash Egypt', 'EG', 'Digital wallet / payment service'],
  ['Orange Cash Egypt', 'EG', 'Digital wallet / payment service'],
  ['InstaPay Egypt', 'EG', 'Digital wallet / payment service'],
  ['Arab Bank', 'JO'],
  ['Housing Bank for Trade and Finance', 'JO'],
  ['Bank al Etihad', 'JO'],
  ['Cairo Amman Bank', 'JO'],
  ['Zain Cash Jordan', 'JO', 'Digital wallet / payment service'],
  ['Dinarak', 'JO', 'Digital wallet / payment service'],
  ['Orange Money Jordan', 'JO', 'Digital wallet / payment service'],
  ['Bank Audi', 'LB'],
  ['BLOM Bank', 'LB'],
  ['Byblos Bank', 'LB'],
  ['Whish Money', 'LB', 'Digital wallet / payment service'],
  ['OMT Pay', 'LB', 'Digital wallet / payment service'],
  ['National Bank of Iraq', 'IQ'],
  ['Trade Bank of Iraq', 'IQ'],
  ['QiCard', 'IQ', 'Digital wallet / payment service'],
  ['ZainCash Iraq', 'IQ', 'Digital wallet / payment service'],
  ['FastPay Iraq', 'IQ', 'Digital wallet / payment service'],
  ['Bank Hapoalim', 'IL'],
  ['Bank Leumi', 'IL'],
  ['Israel Discount Bank', 'IL'],
  ['Mizrahi-Tefahot Bank', 'IL'],
  ['Pepper', 'IL', 'Digital wallet / payment service'],
  ['bit', 'IL', 'Digital wallet / payment service'],
  ['PayBox', 'IL', 'Digital wallet / payment service'],
  ['Ziraat Bankasi', 'TR'],
  ['Turkiye Is Bankasi', 'TR'],
  ['Garanti BBVA', 'TR'],
  ['Akbank', 'TR'],
  ['Yapi Kredi', 'TR'],
  ['QNB Turkiye', 'TR'],
  ['ininal', 'TR', 'Digital wallet / payment service'],
  ['Tosla', 'TR', 'Digital wallet / payment service'],
  ['Bank of Palestine', 'PS'],
  ['PalPay', 'PS', 'Digital wallet / payment service']
];

const curatedWalletProviders = [
  ...walletNames.map(name => ({
    id: `wallet:${name}`,
    name,
    category: 'Digital wallet / payment service',
    source: 'Curated wallet directory',
    countryCodes: walletCountryCodes[name] || []
  })),
  ...regionalProviders.map(([name, countryCode, category = 'Bank']) => ({
    id: `regional:${countryCode}:${name}`,
    name,
    category,
    source: 'Curated regional directory',
    countryCodes: [countryCode]
  }))
];

const plaidBaseUrls = {
  sandbox: 'https://sandbox.plaid.com',
  development: 'https://development.plaid.com',
  production: 'https://production.plaid.com'
};

function getPlaidLogo(logo) {
  if (
    process.env.PROVIDER_LOGOS_AUTHORIZED !== 'true' ||
    typeof logo !== 'string' ||
    !logo ||
    logo.length > 512000 ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(logo)
  ) {
    return null;
  }

  const image = Buffer.from(logo, 'base64');
  const pngSignature = Buffer.from('89504e470d0a1a0a', 'hex');
  if (!image.subarray(0, pngSignature.length).equals(pngSignature)) {
    return null;
  }

  return `data:image/png;base64,${logo}`;
}

function getGoCardlessLogo(logo) {
  if (process.env.PROVIDER_LOGOS_AUTHORIZED !== 'true' || typeof logo !== 'string') {
    return null;
  }

  try {
    const url = new URL(logo);
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'storage.googleapis.com' ||
      !url.pathname.startsWith('/gc-prd-institution_icons-production/')
    ) {
      return null;
    }
    return url.href;
  } catch (error) {
    return null;
  }
}

let cachedProviders;
let cacheExpiresAt = 0;
let cachedFailure;
let failureExpiresAt = 0;
let pendingLoad;

function directoryError(message, status, providers = curatedWalletProviders) {
  const error = new Error(message);
  error.status = status;
  error.providers = providers;
  return error;
}

function requiredEnvironmentValue(name, provider) {
  const value = process.env[name];
  if (typeof value !== 'string' || !value.trim()) {
    throw directoryError(`${provider} directory is not configured. Set ${name} in the server environment.`, 503);
  }
  return value.trim();
}

async function requestJson(provider, url, options) {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      signal: AbortSignal.timeout(15000)
    });
  } catch (error) {
    throw directoryError(`${provider} directory request failed.`, 502);
  }

  if (!response.ok) {
    throw directoryError(`${provider} directory returned HTTP ${response.status}.`, 502);
  }

  try {
    return await response.json();
  } catch (error) {
    throw directoryError(`${provider} directory returned an invalid response.`, 502);
  }
}

function normalizeProviderName(name) {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function mergeProviders(providerGroups) {
  const providersByName = new Map();

  for (const provider of providerGroups.flat()) {
    if (!provider || typeof provider.name !== 'string' || !provider.name.trim()) {
      continue;
    }

    const name = provider.name.trim();
    const nameKey = normalizeProviderName(name);
    if (!nameKey) {
      continue;
    }

    const countryCodes = [...new Set(
      (Array.isArray(provider.countryCodes) ? provider.countryCodes : [])
        .filter(countryCode => typeof countryCode === 'string')
        .map(countryCode => countryCode.toUpperCase())
        .filter(countryCode => /^[A-Z]{2}$/.test(countryCode))
    )].sort();
    const key = `${nameKey}:${countryCodes.join(',') || 'global'}`;
    const current = providersByName.get(key) || {
      id: key,
      name,
      categories: [],
      sources: [],
      countryCodes,
      logo: null
    };

    for (const category of [provider.category]) {
      if (typeof category === 'string' && category && !current.categories.includes(category)) {
        current.categories.push(category);
      }
    }
    for (const source of [provider.source]) {
      if (typeof source === 'string' && source && !current.sources.includes(source)) {
        current.sources.push(source);
      }
    }
    if (!current.logo && typeof provider.logo === 'string') {
      current.logo = provider.logo;
    }
    providersByName.set(key, current);
  }

  return [...providersByName.values()]
    .map(provider => ({
      ...provider,
      categories: provider.categories.sort(),
      sources: provider.sources.sort(),
      countryCodes: provider.countryCodes.sort()
    }))
    .sort((first, second) =>
      first.name.localeCompare(second.name) ||
      first.countryCodes.join(',').localeCompare(second.countryCodes.join(','))
    );
}

async function fetchPlaidProviders() {
  const clientId = requiredEnvironmentValue('PLAID_CLIENT_ID', 'Plaid');
  const secret = requiredEnvironmentValue('PLAID_SECRET', 'Plaid');
  const environment = process.env.PLAID_ENV || 'sandbox';
  const baseUrl = plaidBaseUrls[environment];
  if (!baseUrl) {
    throw directoryError('PLAID_ENV must be sandbox, development, or production.', 503);
  }

  const response = await requestJson('Plaid', `${baseUrl}/institutions/get`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: clientId,
      secret,
      count: 500,
      offset: 0,
      country_codes: PLAID_COUNTRY_CODES,
      ...(process.env.PROVIDER_LOGOS_AUTHORIZED === 'true'
        ? { options: { include_optional_metadata: true } }
        : {})
    })
  });

  if (!Array.isArray(response.institutions)) {
    throw directoryError('Plaid directory response did not contain institutions.', 502);
  }

  return response.institutions
    .filter(institution =>
      institution &&
      typeof institution.institution_id === 'string' &&
      typeof institution.name === 'string'
    )
    .map(institution => ({
      id: `plaid:${institution.institution_id}`,
      name: institution.name,
      category: 'Bank',
      source: 'Plaid',
      countryCodes: institution.country_codes,
      logo: getPlaidLogo(institution.logo)
    }));
}

async function fetchGoCardlessAccessToken() {
  const secretId = requiredEnvironmentValue('GOCARDLESS_SECRET_ID', 'GoCardless');
  const secretKey = requiredEnvironmentValue('GOCARDLESS_SECRET_KEY', 'GoCardless');
  const baseUrl = 'https://bankaccountdata.gocardless.com/api/v2';

  const refreshResponse = await requestJson('GoCardless', `${baseUrl}/token/new/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ secret_id: secretId, secret_key: secretKey })
  });
  if (typeof refreshResponse.refresh !== 'string' || !refreshResponse.refresh) {
    throw directoryError('GoCardless did not return a refresh token.', 502);
  }

  const accessResponse = await requestJson('GoCardless', `${baseUrl}/token/refresh/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ refresh: refreshResponse.refresh })
  });
  if (typeof accessResponse.access !== 'string' || !accessResponse.access) {
    throw directoryError('GoCardless did not return an access token.', 502);
  }

  return accessResponse.access;
}

async function mapWithConcurrency(values, concurrency, mapper) {
  const results = new Array(values.length);
  let nextIndex = 0;

  const workers = Array.from({ length: Math.min(concurrency, values.length) }, async () => {
    while (nextIndex < values.length) {
      const currentIndex = nextIndex++;
      results[currentIndex] = await mapper(values[currentIndex]);
    }
  });
  await Promise.all(workers);
  return results.flat();
}

async function fetchGoCardlessProviders() {
  const accessToken = await fetchGoCardlessAccessToken();
  const baseUrl = 'https://bankaccountdata.gocardless.com/api/v2';

  return mapWithConcurrency(GOCARDLESS_COUNTRY_CODES, 4, async countryCode => {
    const response = await requestJson(
      'GoCardless',
      `${baseUrl}/institutions/?country=${countryCode.toLowerCase()}`,
      {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    if (!Array.isArray(response)) {
      throw directoryError(`GoCardless returned an invalid institution list for ${countryCode}.`, 502);
    }

    return response
      .filter(institution => institution && typeof institution.id === 'string' && typeof institution.name === 'string')
      .map(institution => ({
        id: `gocardless:${institution.id}`,
        name: institution.name,
        category: 'Bank',
        source: 'GoCardless',
        countryCodes: Array.isArray(institution.countries) ? institution.countries : [countryCode],
        logo: getGoCardlessLogo(institution.logo)
      }));
  });
}

async function loadDirectory() {
  const [plaidResult, goCardlessResult] = await Promise.allSettled([
    fetchPlaidProviders(),
    fetchGoCardlessProviders()
  ]);
  const providerGroups = [curatedWalletProviders];
  const failures = [];

  if (plaidResult.status === 'fulfilled') {
    providerGroups.push(plaidResult.value);
  } else {
    failures.push({ source: 'Plaid', error: plaidResult.reason });
  }

  if (goCardlessResult.status === 'fulfilled') {
    providerGroups.push(goCardlessResult.value);
  } else {
    failures.push({ source: 'GoCardless', error: goCardlessResult.reason });
  }

  const providers = mergeProviders(providerGroups);
  if (failures.length) {
    throw directoryError(
      `The directory is incomplete. ${failures.map(({ source, error }) => `${source}: ${error.message}`).join(' ')}`,
      failures.some(({ error }) => error.status === 502) ? 502 : 503,
      providers
    );
  }

  if (providers.length < 500) {
    throw directoryError(
      `The configured directories returned ${providers.length} unique providers; at least 500 are required. Check API access and enabled countries.`,
      503,
      providers
    );
  }

  return providers;
}

async function getProviderDirectory() {
  const now = Date.now();
  if (cachedProviders && cacheExpiresAt > now) {
    return cachedProviders;
  }
  if (cachedFailure && failureExpiresAt > now) {
    throw cachedFailure;
  }
  if (pendingLoad) {
    return pendingLoad;
  }

  pendingLoad = loadDirectory();
  try {
    cachedProviders = await pendingLoad;
    cacheExpiresAt = Date.now() + 6 * 60 * 60 * 1000;
    cachedFailure = undefined;
    failureExpiresAt = 0;
    return cachedProviders;
  } catch (error) {
    cachedFailure = error;
    failureExpiresAt = Date.now() + 60 * 1000;
    throw error;
  } finally {
    pendingLoad = undefined;
  }
}

module.exports = {
  getProviderDirectory,
  mergeProviders,
  curatedWalletProviders
};
