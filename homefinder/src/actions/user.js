import { createRequestTypes, action } from '.';

export const LIST_USERS = createRequestTypes('LIST_USERS');

export const listUsers = {
  init: () => action(LIST_USERS.INIT),
  request: () => action(LIST_USERS.REQUEST),
  success: (response) => action(LIST_USERS.SUCCESS, { response }),
  failure: (error, errorDetails) => action(LIST_USERS.FAILURE, { error, errorDetails }),
};
