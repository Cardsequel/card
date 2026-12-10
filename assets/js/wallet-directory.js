(() => {
  const searchInput = document.getElementById('provider-search');
  const resultsContainer = document.getElementById('provider-directory-results');
  const status = document.getElementById('provider-directory-status');
  const showMoreButton = document.getElementById('provider-directory-more');
  const logoConfig = document.getElementById('provider-directory-config');
  const logoStatus = document.getElementById('provider-logo-status');

  if (!searchInput || !resultsContainer || !status || !showMoreButton || !logoConfig || !logoStatus) {
    return;
  }

  const pageSize = 60;
  let providers = [];
  let visibleCount = pageSize;
  const logoDevKey = logoConfig.dataset.logoDevKey || '';
  const logoDevConfigError = logoConfig.dataset.logoDevConfigError || '';

  function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    element.textContent = text;
    return element;
  }

  function isAllowedLogoSource(logo) {
    if (typeof logo !== 'string') {
      return false;
    }
    if (/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(logo)) {
      return true;
    }

    try {
      const url = new URL(logo);
      return url.protocol === 'https:' &&
        url.hostname === 'storage.googleapis.com' &&
        url.pathname.startsWith('/gc-prd-institution_icons-production/') &&
        /\.png$/i.test(url.pathname);
    } catch (error) {
      return false;
    }
  }

  function providerInitials(name) {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length > 1) {
      return `${words[0][0]}${words[1][0]}`.toUpperCase();
    }
    return (words[0] || '?').slice(0, 2).toUpperCase();
  }

  function getLogoSource(provider) {
    if (isAllowedLogoSource(provider.logo)) {
      try {
        const url = new URL(provider.logo);
        return {
          src: provider.logo,
          referrerPolicy: url.hostname === 'storage.googleapis.com'
            ? 'no-referrer'
            : 'strict-origin-when-cross-origin'
        };
      } catch (error) {
        return null;
      }
    }

    if (/^pk_[A-Za-z0-9._-]+$/.test(logoDevKey)) {
      return {
        src: `https://img.logo.dev/name/${encodeURIComponent(provider.name)}?token=${encodeURIComponent(logoDevKey)}&format=png&size=64&fallback=404`,
        referrerPolicy: 'strict-origin-when-cross-origin'
      };
    }

    return null;
  }

  function createProviderCard(provider) {
    const column = document.createElement('div');
    column.className = 'col-xl-3 col-lg-4 col-md-6 mb-4';
    column.setAttribute('role', 'listitem');

    const card = document.createElement('article');
    card.className = 'card border h-100';

    const body = document.createElement('div');
    body.className = 'card-body d-flex flex-column';

    const heading = document.createElement('div');
    heading.className = 'd-flex align-items-center mb-3';

    const icon = document.createElement('div');
    icon.className = 'connect-wallet-provider-icon mr-3';
    icon.setAttribute('aria-hidden', 'true');

    const logoSource = getLogoSource(provider);
    if (logoSource) {
      icon.classList.add('connect-wallet-provider-icon--logo');
      const logo = document.createElement('img');
      logo.src = logoSource.src;
      logo.alt = '';
      logo.loading = 'lazy';
      logo.decoding = 'async';
      logo.referrerPolicy = logoSource.referrerPolicy;
      logo.addEventListener('error', () => {
        icon.classList.remove('connect-wallet-provider-icon--logo');
        icon.replaceChildren(createTextElement('span', 'connect-wallet-provider-initials', providerInitials(provider.name)));
      }, { once: true });
      icon.appendChild(logo);
    } else {
      icon.appendChild(createTextElement(
        'span',
        'connect-wallet-provider-initials',
        providerInitials(provider.name)
      ));
    }

    const title = createTextElement('h5', 'mb-0 text-break', provider.name);
    heading.append(icon, title);

    const metadata = [
      ...provider.categories,
      ...provider.sources,
      ...(provider.countryCodes.length ? provider.countryCodes : [])
    ].join(' · ');
    const details = createTextElement('p', 'small text-muted mb-3', metadata);

    const directoryBadge = createTextElement('span', 'badge badge-secondary align-self-start mb-3', 'Directory only');
    const connectButton = createTextElement('button', 'btn btn-outline-primary btn-sm mt-auto', 'Connect unavailable');
    connectButton.type = 'button';
    connectButton.disabled = true;

    body.append(heading, details, directoryBadge, connectButton);
    card.appendChild(body);
    column.appendChild(card);
    return column;
  }

  function renderProviders() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const filteredProviders = providers.filter(provider => {
      const searchableText = [
        provider.name,
        ...provider.categories,
        ...provider.sources,
        ...provider.countryCodes
      ].join(' ').toLocaleLowerCase();
      return searchableText.includes(query);
    });

    const visibleProviders = filteredProviders.slice(0, visibleCount);
    resultsContainer.replaceChildren(...visibleProviders.map(createProviderCard));
    showMoreButton.hidden = filteredProviders.length <= visibleCount;

    if (!providers.length) {
      status.textContent = 'No provider entries are available.';
      return;
    }

    if (!filteredProviders.length) {
      status.textContent = 'No providers match your search.';
      return;
    }

    status.textContent = `Showing ${visibleProviders.length} of ${filteredProviders.length} matching providers (${providers.length} in the directory).`;
  }

  searchInput.addEventListener('input', () => {
    visibleCount = pageSize;
    renderProviders();
  });

  showMoreButton.addEventListener('click', () => {
    visibleCount += pageSize;
    renderProviders();
  });

  async function loadProviders() {
    if (logoDevConfigError) {
      logoStatus.textContent = logoDevConfigError;
      logoStatus.classList.add('text-danger');
    } else if (logoDevKey) {
      logoStatus.textContent = 'Logos use Logo.dev name matching when a directory API does not provide one; unmatched names use initials.';
    } else {
      logoStatus.textContent = 'Set a Logo.dev publishable key to enable additional logos. Providers without a permitted logo use initials.';
    }

    try {
      const response = await fetch('/api/wallet-providers', {
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      });
      const result = await response.json();

      if (!Array.isArray(result.providers)) {
        throw new Error('The provider directory returned an invalid response.');
      }

      providers = result.providers.filter(provider =>
        provider &&
        typeof provider.name === 'string' &&
        Array.isArray(provider.categories) &&
        Array.isArray(provider.sources) &&
        Array.isArray(provider.countryCodes)
      );

      const directoryError = !response.ok
        ? result.error || 'The provider directory is incomplete.'
        : result.complete !== true || result.total < result.minimumCount
          ? 'The provider directory did not meet its configured minimum of 500 entries.'
          : null;

      renderProviders();
      if (directoryError) {
        status.textContent = directoryError;
      }
    } catch (error) {
      providers = [];
      renderProviders();
      status.textContent = `Unable to load the provider directory. ${error.message}`;
    }
  }

  loadProviders();
})();
