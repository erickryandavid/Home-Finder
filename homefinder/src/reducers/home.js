import { LIST_HOMES, ADD_HOME } from '../actions/home';

const initialState = {
  loading: false,
  homes: [],
  error: '',
  errorDetails: null,
  formError: false,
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
    case ADD_HOME.REQUEST:
      return { ...state, loading: true, error: '', errorDetails: null, formError: false };
    case ADD_HOME.SUCCESS:
      return {
        ...state,
        loading: false,
        homes: [...state.homes, response],
      };
    case ADD_HOME.FAILURE:
      return {
        ...state,
        error,
        errorDetails,
        loading: false,
        formError: true,
      };
    default:
      return state;
  }
};
