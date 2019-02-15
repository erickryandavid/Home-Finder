import { all, fork, take, takeEvery, takeLatest } from 'redux-saga/effects';

import * as chat from '../actions/chat';
import * as home from '../actions/home';
import * as user from '../actions/user';
import { NAVIGATE } from '../actions';
import { history } from '../services';
import { authSaga } from './auth';
import { listRooms, fetchRoomMessages, addRoomMessage } from './chat';
import { listHomes, addHome } from './home';
import { listUsers } from './user';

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
  yield takeLatest(chat.LIST_ROOMS.INIT, listRooms);
  yield takeLatest(chat.FETCH_ROOM_MESSAGES.INIT, fetchRoomMessages);
  yield takeLatest(user.LIST_USERS.INIT, listUsers);
  yield takeEvery(home.ADD_HOME.INIT, addHome);
  yield takeEvery(chat.ADD_ROOM_MESSAGE.INIT, addRoomMessage);
}
