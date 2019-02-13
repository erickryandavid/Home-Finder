import { createRequestTypes, action } from '.';

export const LIST_HOMES = createRequestTypes('LIST_HOMES');
export const ADD_HOME = createRequestTypes('ADD_HOME');

export const listHomes = {
  init: (data) => action(LIST_HOMES.INIT, { data }),
  request: () => action(LIST_HOMES.REQUEST),
  success: (response, start) => action(LIST_HOMES.SUCCESS, { response, start }),
  failure: (error, errorDetails) => action(LIST_HOMES.FAILURE, { error, errorDetails }),
};

export const addHome = {
  init: data => action(ADD_HOME.INIT, { data }),
  request: () => action(ADD_HOME.REQUEST),
  success: response => action(ADD_HOME.SUCCESS, { response }),
  failure: (error, errorDetails) => action(ADD_HOME.FAILURE, { error, errorDetails }),
};
