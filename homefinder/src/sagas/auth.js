import { call, put, race, take } from 'redux-saga/effects';

import * as auth from '../actions/auth';
import { navigate } from '../actions';
import { api } from '../services';

export function* loginTask({ data, next }) {
  yield put(auth.login.request());
  const { response, error, errorDetails } = yield call(api.login, data);
  if (response) {
    const user = response[0];
    yield put(auth.login.success(user));
    if (next) yield put(navigate(next));
  } else {
    yield put(auth.login.failure(error, errorDetails));
  }
}

export function* logoutTask() {
  yield put(auth.logout.request());
  yield put(auth.logout.success());
}

export function* authSaga() {
  while (true) {
    const { login, logout } = yield race({
      login: take(auth.AUTH_LOGIN.INIT),
      logout: take(auth.AUTH_LOGOUT.INIT),
    });

    if (login) {
      const { data, next } = login;
      yield call(loginTask, { data, next });
    } else if (logout) {
      yield call(logoutTask);
    }
  }
}
