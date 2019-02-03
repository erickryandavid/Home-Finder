import { call, put } from 'redux-saga/effects';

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
