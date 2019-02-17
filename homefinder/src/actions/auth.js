import { createRequestTypes, action } from '.';

export const AUTH_LOGIN = createRequestTypes('AUTH_LOGIN');
export const AUTH_LOGOUT = createRequestTypes('AUTH_LOGOUT');

export const login = {
  init: (data, next) => action(AUTH_LOGIN.INIT, { data, next }),
  request: () => action(AUTH_LOGIN.REQUEST),
  success: (response) => action(AUTH_LOGIN.SUCCESS, { response }),
  failure: (error, errorDetails) => action(AUTH_LOGIN.FAILURE, { error, errorDetails }),
};

export const logout = {
  init: () => action(AUTH_LOGOUT.INIT),
  request: () => action(AUTH_LOGOUT.REQUEST),
  success: (response) => action(AUTH_LOGOUT.SUCCESS, { response }),
  failure: (error, errorDetails) => action(AUTH_LOGOUT.FAILURE, { error, errorDetails }),
};
