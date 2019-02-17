import React from 'react';
import _ from 'lodash';
import PropTypes from 'prop-types';
import qs from 'querystring';
import { connect } from 'react-redux';
import { Form, Header, Search } from 'semantic-ui-react';

import { navigate } from '../../actions';
import { PHCities } from './constants';
import styles from './styles.module.scss';

class HomeSearch extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      q: '',
      results: [],
    };
  }

  resetComponent = () => this.setState({ q: '', results: [] });

  handleResultSelect = (e, { result }) => {
    this.setState({ q: result.title }, () => {
      this.handleSubmit();
    });
  };

  handleSearchChange = (e, data) => {
    this.setState({ q: data.value });

    setTimeout(() => {
      const { q } = this.state;
      if (q.length < 1) return this.resetComponent();

      const re = new RegExp(_.escapeRegExp(q), 'i');
      const isMatch = result => re.test(result.title);

      this.setState({ results: _.filter(PHCities, isMatch) });

      return null;
    }, 300);
  };

  handleSubmit = () => {
    const { q } = this.state;
    // const searchParams = { q: q.split(',')[0] };
    const searchParams = { q };
    const urlSearchString = qs.stringify(searchParams);
    this.props.navigate(`/homes?${urlSearchString}`);
  };

  render() {
    const { q, results } = this.state;

    return (
      <div className={styles.homeSearch}>
        <Header as="h2">We&#39;ll help you find your forever home</Header>
        <Form onSubmit={this.handleSubmit}>
          <Search
            placeholder="Address, City, ZIP"
            name="q"
            value={q}
            results={results}
            onResultSelect={this.handleResultSelect}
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
