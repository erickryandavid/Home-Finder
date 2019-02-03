import { LIST_HOMES } from '../actions/home';

const initialState = {
  loading: false,
  homes: [],
  error: '',
  errorDetails: null,
};

export default (state = initialState, action) => {
  const { type, response, error, errorDetails } = action;
  switch (type) {
    case LIST_HOMES.REQUEST:
      return { ...state, loading: true, error: '', errorDetails: null };
    case LIST_HOMES.SUCCESS:
      return { ...state, loading: false, homes: response };
    case LIST_HOMES.FAILURE:
      return { ...state, error, errorDetails, loading: false };
    default:
      return state;
  }
};
