import { call, put, race, take } from 'redux-saga/effects';

import * as auth from '../actions/auth';
import { navigate } from '../actions';

export function* loginTask({ next }) {
  yield put(auth.login.request());
  // hard-coded user
  const response = {
    id: 1,
    slug: 'davz',
    email: 'davz@icannhas.com',
    name: 'Erick Ryan David',
    phone: '+639334136621',
  };
  yield put(auth.login.success(response));
  if (next) yield put(navigate(next));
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
      const { next } = login;
      yield call(loginTask, { next });
    } else if (logout) {
      yield call(logoutTask);
    }
  }
}
