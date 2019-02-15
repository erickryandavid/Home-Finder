import { LIST_USERS } from '../actions/user';

const initialState = {
  loading: false,
  users: [],
  error: '',
  errorDetails: null,
};

export default (state = initialState, action) => {
  const { type, response, error, errorDetails } = action;
  switch (type) {
    case LIST_USERS.REQUEST:
      return { ...state, loading: true, error: '', errorDetails: null };
    case LIST_USERS.SUCCESS:
      return { ...state, loading: false, users: response };
    case LIST_USERS.FAILURE:
      return { ...state, error, errorDetails, loading: false };
    default:
      return state;
  }
};
