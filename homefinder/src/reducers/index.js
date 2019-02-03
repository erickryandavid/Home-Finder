import { combineReducers } from 'redux';

import home from './home';

const appReducer = combineReducers({
  home,
});

export default (state, action) => appReducer(state, action);
