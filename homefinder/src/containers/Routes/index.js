import React from 'react';
import Helmet from 'react-helmet';
import { Link, Router, Switch, Route } from 'react-router-dom';
import { Header } from 'semantic-ui-react';

import HomeSearch from '../Home';
import HomeList from '../Home/HomeList';
import HomeDetail from '../Home/HomeDetail';
import styles from './styles.module.scss';

class RouteBase extends React.Component {
  render() {
    return (
      <Router history={this.props.history}>
        <div className={styles.container}>
          <Helmet>
            <title>HomeFinder</title>
          </Helmet>
          <Link to="/">
            <Header as="h1">HomeFinder</Header>
          </Link>
          <Switch>
            <Route exact path="/" component={HomeSearch} />
            <Route exact path="/homes" component={HomeList} />
            <Route exact path="/homes/:houseId" component={HomeDetail} />
          </Switch>
        </div>
      </Router>
    )
  }
}

export default RouteBase;
