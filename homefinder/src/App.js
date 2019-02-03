import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import Routes from './containers/Routes';
import { history } from './services';
import rootSaga from './sagas';
import configureStore from './store/configureStore';

export default class App extends React.Component {
  constructor(props) {
    super(props);
    const { store, persistor } = configureStore();
    store.runSaga(rootSaga);
    this.store = store;
    this.persistor = persistor;
  }

  render() {
    return (
      <Provider store={this.store}>
        <PersistGate
          persistor={this.persistor}
          loading={null}
        >
          <Routes history={history} />
        </PersistGate>
      </Provider>
    );
  }
}
