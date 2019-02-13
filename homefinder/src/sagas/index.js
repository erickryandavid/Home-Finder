import { all, fork, take, takeEvery, takeLatest } from 'redux-saga/effects';

import * as home from '../actions/home';
import { NAVIGATE } from '../actions';
import { history } from '../services';
import { authSaga } from './auth';
import { listHomes, addHome } from './home';

export function* watchNavigate() {
  while (true) {
    const { pathname, replace } = yield take(NAVIGATE);
    if (replace) {
      yield history.replace(pathname);
    } else {
      yield history.push(pathname);
    }
  }
}

export default function* rootSaga() {
  yield all([
    fork(authSaga),
    fork(watchNavigate),
  ]);
  yield takeLatest(home.LIST_HOMES.INIT, listHomes);
  yield takeEvery(home.ADD_HOME.INIT, addHome);
}
