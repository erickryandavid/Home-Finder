import { combineReducers } from 'redux';

import auth from './auth';
import home from './home';

const appReducer = combineReducers({
  auth,
  home,
});

export default (state, action) => appReducer(state, action);
