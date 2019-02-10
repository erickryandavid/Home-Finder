const INIT = 'INIT';
const REQUEST = 'REQUEST';
const SUCCESS = 'SUCCESS';
const FAILURE = 'FAILURE';
const REMOVAL = 'REMOVAL';

export const NAVIGATE = 'NAVIGATE';

export function createRequestTypes(base) {
  const res = {};
  [INIT, REQUEST, SUCCESS, FAILURE, REMOVAL].forEach((type) => {
    res[type] = `${base}_${type}`;
  });
  return res;
}

export function action(type, payload = {}) {
  return {
    type,
    ...payload,
  };
}

export const navigate = (pathname, replace = false) => action(NAVIGATE, { pathname, replace });
