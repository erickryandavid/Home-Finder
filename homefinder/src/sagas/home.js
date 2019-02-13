import { call, put } from 'redux-saga/effects';

import { navigate } from '../actions';
import * as home from '../actions/home';
import { api } from '../services';

export function* listHomes({ data }) {
  yield put(home.listHomes.request());
  const { response, error, errorDetails } = yield call(api.listHomes, data);
  if (response) {
    yield put(home.listHomes.success(response));
  } else {
    yield put(home.listHomes.failure(error, errorDetails));
  }
}

export function* addHome({ data }) {
  yield put(home.addHome.request());
  const { response, error, errorDetails } = yield call(api.addHome, data);
  if (response) {
    yield put(home.addHome.success(response));
    if (response.id) yield put(navigate(`/homes/${response.id}`));
  } else {
    yield put(home.addHome.failure(error, errorDetails));
  }
}
