import { AUTH_LOGIN, AUTH_LOGOUT } from '../actions/auth';

const initialState = {
  loading: false,
  user: null,
  error: '',
  errorDetails: null,
};

export default (state = initialState, action) => {
  const { type, response, error, errorDetails } = action;
  switch (type) {
    case AUTH_LOGIN.REQUEST:
    case AUTH_LOGOUT.REQUEST:
      return { ...state, loading: true, error: '', errorDetails: null };
    case AUTH_LOGIN.SUCCESS:
      return { ...state, loading: false, user: response };
    case AUTH_LOGIN.FAILURE:
      return { ...state, error, errorDetails, loading: false };
    case AUTH_LOGOUT.SUCCESS:
      return { ...state, loading: false, user: null };
    default:
      return state;
  }
};
