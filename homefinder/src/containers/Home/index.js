import React from 'react';
import PropTypes from 'prop-types';
import qs from 'querystring';
import { connect } from 'react-redux';
import { Form, Header, Search } from 'semantic-ui-react';

import { navigate } from '../../actions';
import styles from './styles.module.scss';

class HomeSearch extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      q: '',
    };
  }

  handleSearchChange = (e, data) => {
    this.setState({ q: data.value });
  }

  handleSubmit = () => {
    const { q } = this.state;
    const searchParams = { q };
    const urlSearchString = qs.stringify(searchParams);
    this.props.navigate(`/homes?${urlSearchString}`);
  };

  render() {
    const { q } = this.state;

    return (
      <div className={styles.homeSearch}>
        <Header as="h2">We&#39;ll help you find your forever home</Header>
        <Form onSubmit={this.handleSubmit}>
          <Search
            open={false}
            placeholder="Address, City, ZIP"
            name="q"
            value={q}
            onSearchChange={this.handleSearchChange}
          />
        </Form>
      </div>
    );
  }
}

HomeSearch.propTypes = {
  navigate: PropTypes.func.isRequired,
};

export default connect(
  () => ({}),
  { navigate },
)(HomeSearch);
