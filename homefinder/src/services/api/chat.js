import { callApi } from './base';

export const listRooms = () => callApi('rooms');

export const fetchRoomMessages = (roomId) => callApi(
  `rooms/${roomId}/messages?_sort=created&_order=asc`,
);

export const addRoomMessage = (roomId, data) => callApi(
  `rooms/${roomId}/messages`,
  'POST',
  { 'Content-Type': 'application/json' },
  JSON.stringify(data),
);
