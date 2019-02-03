import { createStore, applyMiddleware, compose } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import createSagaMiddleware, { END } from 'redux-saga';

import reducers from '../reducers';

export default function configureStore(initialState = {}) {
  const persistConfig = {
    key: 'homefinder',
    storage,
  };

  const persistedReducer = persistReducer(persistConfig, reducers);
  const sagaMiddleware = createSagaMiddleware();
  const store = createStore(
    persistedReducer,
    initialState,
    compose(
      applyMiddleware(sagaMiddleware),
    ),
  );

  store.runSaga = sagaMiddleware.run;
  store.close = () => store.dispatch(END);

  const persistor = persistStore(store);

  return { store, persistor };
}
