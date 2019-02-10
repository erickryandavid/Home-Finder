import React from 'react';
import PropTypes from 'prop-types';
import Helmet from 'react-helmet';
import { Link, Router, Switch, Route } from 'react-router-dom';
import { Header } from 'semantic-ui-react';

import HomeSearch from '../Home';
import HomeList from '../Home/HomeList';
import HomeDetail from '../Home/HomeDetail';
import HomeForm from '../Home/HomeForm';
import UserMenu from './Menu';
import styles from './styles.module.scss';

class RouteBase extends React.Component {
  render() {
    return (
      <Router history={this.props.history}>
        <div className={styles.container}>
          <Helmet>
            <title>HomeFinder</title>
          </Helmet>
          <div className={styles.homeHeader}>
            <Link to="/">
              <Header as="h1">HomeFinder</Header>
            </Link>
            <UserMenu />
          </div>
          <Switch>
            <Route exact path="/" component={HomeSearch} />
            <Route exact path="/homes" component={HomeList} />
            <Route exact path="/homes/add" component={HomeForm} />
            <Route exact path="/homes/:houseId" component={HomeDetail} />
          </Switch>
        </div>
      </Router>
    );
  }
}

RouteBase.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default RouteBase;
