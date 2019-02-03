const OFFLINE = 'You are offline';

function offlineResponse() {
  return { offline: true, message: OFFLINE };
}

export function getFullUrl(endpoint) {
  return `http://localhost:3001/${endpoint}`;
}

export function callApi(endpoint, method = 'GET', headers = {}, body = '') {
  const fullUrl = getFullUrl(endpoint);
  const params = {
    method,
    credentials: 'include',
    headers: {
      'X-Requested-With': 'XMLHttpRequest',
      ...headers,
    },
  };

  if (method === 'PATCH' || method === 'POST' || method === 'PUT') {
    params.body = body;
  }

  return fetch(fullUrl, params)
    .then(r => Promise.resolve(r)
      .then((response) => {
        if (response.status < 100 || response.status >= 500) {
          return Promise.reject(offlineResponse());
        }
        return response;
      })
      .then(
        (response) => {
          if (response.status === 204) {
            return Promise.resolve({ json: {}, response });
          }
          if ('map' in response.headers && response.headers.map['content-type'] !== 'application/json; charset=utf-8') {
            return response.blob().then(blob => ({ blob, response }));
          }
          return response.json().then(json => ({ json, response }));
        },
        ({ offline }) => Promise.reject({ offline }),
      )
      .then(
        ({ blob, json, response }) => {
          if (!response.ok) {
            return Promise.reject(json);
          }
          if (blob) {
            return blob;
          }

          return json;
        },
        ({ offline }) => Promise.reject({ offline }),
      )
      .then(
        response => ({ response }),
        ({ offline, ...error }) => {
          if (offline || error.errno === 'EAI_AGAIN' || Object.keys(error) === 0) {
            return { error: OFFLINE, errorDetails: offlineResponse() };
          }
          return {
            error: error.message || error.detail || 'Something bad happened.',
            errorDetails: error,
          };
        },
      ),
    )
    .catch(() => ({ error: OFFLINE, errorDetails: offlineResponse() }));
}
