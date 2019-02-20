import { combineReducers } from 'redux';

import auth from './auth';
import chat from './chat';
import home from './home';
import user from './user';

const appReducer = combineReducers({
  auth,
  chat,
  home,
  user,
});

export default (state, action) => appReducer(state, action);
