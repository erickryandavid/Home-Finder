import React from 'react';
import PropTypes from 'prop-types';
import Helmet from 'react-helmet';
import { connect } from 'react-redux';
import { Link, Router, Switch, Route } from 'react-router-dom';
import { Header } from 'semantic-ui-react';

import { listRooms } from '../../actions/chat';
import { listUsers } from '../../actions/user';
import HomeSearch from '../Home';
import HomeList from '../Home/HomeList';
import HomeDetail from '../Home/HomeDetail';
import HomeForm from '../Home/HomeForm';
import UserMenu from './Menu';
import styles from './styles.module.scss';

class RouteBase extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      drone: null,
    };
  }

  componentDidMount() {
    const { listRooms, listUsers, user } = this.props;
    listUsers();
    if (user) {
      listRooms();
      this.initScaleDrone();
    }
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.user) {
      nextProps.listRooms();
      this.initScaleDrone();
    } else {
      this.setState({ drone: null });
    }
  }

  initScaleDrone = () => {
    const { user } = this.props;
    const drone = new window.Scaledrone(
      'eICuvWghPoAhGrWN',
      { data: user },
    );
    drone.on('open', error => {
      if (error) {
        return console.error(error);
      }
      this.setState({ drone });
      return null;
    });
  };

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
            <Route
              exact
              path="/homes/:houseId"
              render={props => <HomeDetail {...props} drone={this.state.drone} />}
            />
          </Switch>
        </div>
      </Router>
    );
  }
}

RouteBase.propTypes = {
  history: PropTypes.shape().isRequired,
  user: PropTypes.object,
  listRooms: PropTypes.func.isRequired,
  listUsers: PropTypes.func.isRequired,
};

RouteBase.defaultProps = {
  user: null,
};

const mapStateToProps = (state) => {
  const { user } = state.auth;
  return { user };
};

const mapDispatchToProps = {
  listRooms: listRooms.init,
  listUsers: listUsers.init,
};

export default connect(mapStateToProps, mapDispatchToProps)(RouteBase);
