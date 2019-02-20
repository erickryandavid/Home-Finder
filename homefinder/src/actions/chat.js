import { createRequestTypes, action } from '.';

export const LIST_ROOMS = createRequestTypes('LIST_ROOMS');
export const FETCH_ROOM_MESSAGES = createRequestTypes('FETCH_ROOM_MESSAGES');
export const ADD_ROOM_MESSAGE = createRequestTypes('ADD_ROOM_MESSAGE');

export const listRooms = {
  init: () => action(LIST_ROOMS.INIT),
  request: () => action(LIST_ROOMS.REQUEST),
  success: (response) => action(LIST_ROOMS.SUCCESS, { response }),
  failure: (error, errorDetails) => action(LIST_ROOMS.FAILURE, { error, errorDetails }),
};

export const fetchRoomMessages = {
  init: (roomId) => action(FETCH_ROOM_MESSAGES.INIT, { roomId }),
  request: () => action(FETCH_ROOM_MESSAGES.REQUEST),
  success: (roomId, response) => action(FETCH_ROOM_MESSAGES.SUCCESS, { roomId, response }),
  failure: (error, errorDetails) => action(FETCH_ROOM_MESSAGES.FAILURE, { error, errorDetails }),
};

export const addRoomMessage = {
  init: (roomId, data) => action(ADD_ROOM_MESSAGE.INIT, { roomId, data }),
  request: () => action(ADD_ROOM_MESSAGE.REQUEST),
  success: (response) => action(ADD_ROOM_MESSAGE.SUCCESS, { response }),
  failure: (error, errorDetails) => action(ADD_ROOM_MESSAGE.FAILURE, { error, errorDetails }),
};
