import { call, put } from 'redux-saga/effects';

import * as chat from '../actions/chat';
import { api } from '../services';

export function* listRooms() {
  yield put(chat.listRooms.request());
  const { response, error, errorDetails } = yield call(api.listRooms);
  if (response) {
    yield put(chat.listRooms.success(response));
  } else {
    yield put(chat.listRooms.failure(error, errorDetails));
  }
}

export function* fetchRoomMessages({ roomId }) {
  yield put(chat.fetchRoomMessages.request());
  const { response, error, errorDetails } = yield call(api.fetchRoomMessages, roomId);
  if (response) {
    yield put(chat.fetchRoomMessages.success(roomId, response));
  } else {
    yield put(chat.fetchRoomMessages.failure(error, errorDetails));
  }
}

export function* addRoomMessage({ roomId, data }) {
  yield put(chat.addRoomMessage.request());
  const { response, error, errorDetails } = yield call(api.addRoomMessage, roomId, data);
  if (response) {
    yield put(chat.addRoomMessage.success(response));
  } else {
    yield put(chat.addRoomMessage.failure(error, errorDetails));
  }
}
