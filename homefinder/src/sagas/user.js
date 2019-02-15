import { call, put } from 'redux-saga/effects';

import * as user from '../actions/user';
import { api } from '../services';

export function* listUsers() {
  yield put(user.listUsers.request());
  const { response, error, errorDetails } = yield call(api.listUsers);
  if (response) {
    yield put(user.listUsers.success(response));
  } else {
    yield put(user.listUsers.failure(error, errorDetails));
  }
}
