import { createRequestTypes, action } from '.';

export const LIST_HOMES = createRequestTypes('LIST_HOMES');

export const listHomes = {
  init: (data) => action(LIST_HOMES.INIT, { data }),
  request: () => action(LIST_HOMES.REQUEST),
  success: (response, start) => action(LIST_HOMES.SUCCESS, { response, start }),
  failure: (error, errorDetails) => action(LIST_HOMES.FAILURE, { error, errorDetails }),
};
