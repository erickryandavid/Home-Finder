import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Button, Form, Menu, Modal } from 'semantic-ui-react';

import { navigate } from '../../actions';
import { login, logout } from '../../actions/auth';

class UserMenu extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      modalOpen: false,
      email: '',
      password: '',
      next: '',
    };
  }

  handleChange = (e, data) => {
    const { name, value } = data;
    this.setState({ [name]: value });
  };

  handleLogin = ({ next }) => this.setState({ next, modalOpen: true });

  handleModalClose = () => this.setState({ modalOpen: false });

  handleSubmit = () => {
    const { email, password, next } = this.state;
    const data = { email, password };
    this.props.login(data, next);
    this.handleModalClose();
  };

  handleLogout = () => {
    this.props.logout();
  };

  handleListProperty = () => {
    const { user, navigate } = this.props;
    if (user) {
      navigate('/homes/add');
    } else {
      this.handleLogin({ next: '/homes/add' });
    }
  };

  render() {
    const { user } = this.props;
    const { modalOpen } = this.state;
    return (
      <React.Fragment>
        <Menu secondary compact>
          {user ? (
            <React.Fragment>
              <Menu.Item position="right">{user.name}</Menu.Item>
              <Menu.Item onClick={this.handleLogout}>Logout</Menu.Item>
            </React.Fragment>
          ) : (
            <Menu.Item
              position="right"
              onClick={this.handleLogin}
            >
              Login
            </Menu.Item>
          )}
          <Menu.Item onClick={this.handleListProperty}>List your Property</Menu.Item>
        </Menu>
        <Modal
          size="mini"
          open={modalOpen}
          onClose={this.handleModalClose}
        >
          <Modal.Header>Login to your account</Modal.Header>
          <Modal.Content>
            <Form onSubmit={this.handleSubmit}>
              <Form.Input
                name="email"
                label="Email Address"
                type="email"
                onChange={this.handleChange}
              />
              <Form.Input
                type="password"
                name="password"
                label="Password"
                onChange={this.handleChange}
              />
              <Button
                primary
                type="submit"
              >
                Login
              </Button>
            </Form>
          </Modal.Content>
        </Modal>
      </React.Fragment>
    );
  }
}

UserMenu.propTypes = {
  user: PropTypes.object,
  login: PropTypes.func.isRequired,
  logout: PropTypes.func.isRequired,
  navigate: PropTypes.func.isRequired,
};

UserMenu.defaultProps = {
  user: null,
};

const mapStateToProps = (state) => {
  const { user } = state.auth;
  return { user };
};

const mapDispatchToProps = {
  login: login.init,
  logout: logout.init,
  navigate,
};

export default connect(mapStateToProps, mapDispatchToProps)(UserMenu);
