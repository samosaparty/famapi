import { FAMEPILOT_API_BASE_URL, FAMEPILOT_API_KEY, FAMEPILOT_APP_ID, FAMEPILOT_BUSINESS_UUID } from './constants';

function buildUrl(path, params = {}) {
  const url = new URL(`${FAMEPILOT_API_BASE_URL}${path}`);
  const mergedParams = { business_uuid: FAMEPILOT_BUSINESS_UUID, ...params };

  Object.entries(mergedParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  return url;
}

export async function famepilotFetch(path, options = {}) {
  if (!FAMEPILOT_API_KEY) {
    throw new Error('FAMEPILOT_API_KEY is not configured. Set it in .env.local.');
  }

  if (!FAMEPILOT_APP_ID) {
    throw new Error('FAMEPILOT_APP_ID is not configured. Set it in .env.local.');
  }

  if (!FAMEPILOT_BUSINESS_UUID) {
    throw new Error('FAMEPILOT_BUSINESS_UUID is not configured. Set it in .env.local.');
  }

  const url = buildUrl(path, options.params);

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      appid: FAMEPILOT_APP_ID,
      'x-api-key': FAMEPILOT_API_KEY,
    },
    cache: 'no-store',
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(`Famepilot fetch failed (${response.status}): ${text}`);
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`Invalid JSON response from Famepilot: ${error instanceof Error ? error.message : 'unknown'}`);
  }
}
