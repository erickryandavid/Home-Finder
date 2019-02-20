import { LIST_ROOMS, FETCH_ROOM_MESSAGES, ADD_ROOM_MESSAGE } from '../actions/chat';

const initialState = {
  loading: false,
  rooms: [],
  roomMessages: [],
  error: '',
  errorDetails: null,
};

export default (state = initialState, action) => {
  const { type, roomId, response, error, errorDetails } = action;
  switch (type) {
    case LIST_ROOMS.REQUEST:
      return { ...state, loading: true, error: '', errorDetails: null };
    case LIST_ROOMS.SUCCESS:
      return { ...state, loading: false, rooms: response };
    case LIST_ROOMS.FAILURE:
      return { ...state, error, errorDetails, loading: false };
    case FETCH_ROOM_MESSAGES.REQUEST:
      return { ...state, loading: true, error: '', errorDetails: null };
    case FETCH_ROOM_MESSAGES.SUCCESS: {
      let newRoomMessages = state.roomMessages;
      if (newRoomMessages.filter((room) => room.id === roomId).length === 0) {
        newRoomMessages.push({
          id: roomId,
          messages: response,
        });
      } else {
        newRoomMessages = newRoomMessages.map((room) => {
          if (room.id === roomId) {
            return {
              id: roomId,
              messages: response,
            };
          }
          return room;
        });
      }
      return {
        ...state,
        loading: false,
        roomMessages: newRoomMessages,
      };
    }
    case FETCH_ROOM_MESSAGES.FAILURE:
      return { ...state, error, errorDetails, loading: false };
    case ADD_ROOM_MESSAGE.REQUEST:
      return { ...state, loading: true, error: '', errorDetails: null };
    case ADD_ROOM_MESSAGE.SUCCESS: {
      const newRoomMessages = state.roomMessages.map((room) => {
        if (room.id === parseInt(response.roomId, 10)) {
          return {
            id: room.id,
            messages: [...room.messages, response],
          };
        }
        return room;
      });
      return { ...state, loading: false, roomMessages: newRoomMessages };
    }
    case ADD_ROOM_MESSAGE.FAILURE:
      return { ...state, error, errorDetails, loading: false };
    default:
      return state;
  }
};
