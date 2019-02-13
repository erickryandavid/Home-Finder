import React from 'react';
import classNames from 'classnames';
import Humanize from 'humanize-plus';
import PropTypes from 'prop-types';
import qs from 'querystring';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import { Button, Dimmer, Dropdown, Grid, Icon, Input, List, Loader, Search } from 'semantic-ui-react';
import ImageGallery from 'react-image-gallery';

import { navigate } from '../../actions';
import { listHomes } from '../../actions/home';
import HomesMap from '../../components/Home/HomesMap';
import { propertyTypeFilters, bedBathOptions } from './constants';
import styles from './styles.module.scss';

class HomeList extends React.Component {
  constructor(props) {
    super(props);
    const params = qs.parse(props.location.search.slice(1));
    const { q, type, bed, bath, minPrice, maxPrice, showMap } = params;
    this.state = {
      q: q || '',
      type: type || '',
      bed: parseInt(bed, 10) || '',
      bath: parseInt(bath, 10) || '',
      minPrice: minPrice || '',
      maxPrice: maxPrice || '',
      showMap: showMap === 'true' || false,
    };
  }

  componentDidMount() {
    this.props.listHomes({ data: this.state });
  }

  updateUrl = () => {
    const urlSearchString = qs.stringify(this.state);
    this.props.navigate(`/homes?${urlSearchString}`);
  }

  handleChange = (e, data) => {
    const { name, value } = data;
    this.setState({ [name]: value }, () => {
      this.updateUrl();
      this.props.listHomes({ data: this.state });
    });
  };

  handleClearFilters = () => {
    this.setState({
      type: '',
      bed: '',
      bath: '',
      minPrice: '',
      maxPrice: '',
    }, () => {
      this.updateUrl();
      this.props.listHomes({ data: this.state });
    });
  };

  handleShowMap = () => {
    this.setState({ showMap: true }, () => {
      this.updateUrl();
    });
  };

  handleHideMap = () => {
    this.setState({ showMap: false }, () => {
      this.updateUrl();
    });
  };

  render() {
    const { homes, loading, navigate } = this.props;
    const { q, type, bed, bath, minPrice, maxPrice, showMap } = this.state;
    return (
      <div className={styles.homeList}>
        <List horizontal>
          <List.Item>
            <Search
              open={false}
              placeholder="Address, City, ZIP"
              name="q"
              value={q}
              onSearchChange={this.handleChange}
            />
          </List.Item>
          <List.Item>
            <Dropdown
              selection
              name="type"
              placeholder="Type"
              options={propertyTypeFilters}
              value={type}
              onChange={this.handleChange}
            />
          </List.Item>
          <List.Item>
            <Input
              className={styles.price}
              placeholder="Min Price"
              type="number"
              name="minPrice"
              value={minPrice}
              onChange={this.handleChange}
            />
          </List.Item>
          <List.Item>
            <Input
              className={styles.price}
              placeholder="Max Price"
              type="number"
              name="maxPrice"
              value={maxPrice}
              onChange={this.handleChange}
            />
          </List.Item>
          <List.Item>
            <Dropdown
              selection
              name="bed"
              placeholder="Bed"
              options={bedBathOptions}
              value={bed}
              onChange={this.handleChange}
            />
          </List.Item>
          <List.Item>
            <Dropdown
              selection
              name="bath"
              placeholder="Bath"
              options={bedBathOptions}
              value={bath}
              onChange={this.handleChange}
            />
          </List.Item>
          <List.Item>
            <Button
              basic
              onClick={this.handleClearFilters}
            >
              Clear Filters
            </Button>
          </List.Item>
        </List>
        {showMap ? (
          <Button
            icon
            labelPosition="left"
            className={styles.mapToggle}
            onClick={this.handleHideMap}
          >
            <Icon name="list" />
            View List
          </Button>
        ) : (
          <Button
            icon
            labelPosition="left"
            className={styles.mapToggle}
            onClick={this.handleShowMap}
          >
            <Icon name="map marker alternate" />
            View Map
          </Button>
        )}
        <div
          className={classNames(
            styles.homesContainer,
            showMap ? styles.homesContainerWithMap : null,
          )}
        >
          <Dimmer active={loading} inverted>
            <Loader inverted content="Finding Homes" />
          </Dimmer>
          <p className={styles.resultsCount}>
            {homes.length > 0 ? (
              `${homes.length} ${Humanize.pluralize(homes.length, 'home')} found`
            ) : (
              'No homes found'
            )}
          </p>
          <Grid
            columns={showMap ? 2 : 3}
            className={classNames(
              styles.homesResult,
              showMap ? styles.homesResultWithMap : null,
            )}
          >
            {homes.map((home) => (
              <Grid.Column key={home.id}>
                <div className={styles.homeItem}>
                  <ImageGallery
                    items={home.pictures}
                    lazyLoad
                    disableSwipe
                    disableArrowKeys
                    showFullscreenButton={false}
                    showPlayButton={false}
                    showThumbnails={false}
                    onClick={() => navigate(`/homes/${home.id}`)}
                  />
                  <Link to={`/homes/${home.id}`}>
                    <div className={styles.homeLink}>
                      <p className={styles.homePrice}>
                        PHP
                        {' '}
                        {home.price.toLocaleString('en', {
                          minimumFractionDigits: 2,
                        })}
                      </p>
                      <p className={styles.homeLocation}>{`${home.address}, ${home.city}`}</p>
                      <List horizontal>
                        <List.Item>
                          {home.type.charAt(0).toUpperCase() + home.type.slice(1)}
                        </List.Item>
                        <List.Item>
                          {home.bedrooms}
                          {' '}
                          {`${Humanize.pluralize(home.bedrooms, 'bed')}`}
                        </List.Item>
                        <List.Item>
                          {home.bathrooms}
                          {' '}
                          {`${Humanize.pluralize(home.bathrooms, 'bath')}`}
                        </List.Item>
                        <List.Item>
                          {`Floor: ${home.floorArea} sqm`}
                        </List.Item>
                        {home.type === 'house' && (
                          <List.Item>
                            {`Lot: ${home.lotArea} sqm`}
                          </List.Item>
                        )}
                      </List>
                    </div>
                  </Link>
                </div>
              </Grid.Column>
            ))}
          </Grid>
          {showMap && (
            <Grid columns={1} className={styles.homesMap}>
              <Grid.Column>
                <HomesMap homes={homes} />
              </Grid.Column>
            </Grid>
          )}
        </div>
      </div>
    );
  }
}

HomeList.propTypes = {
  homes: PropTypes.array,
  loading: PropTypes.bool,
  location: PropTypes.object.isRequired,
  listHomes: PropTypes.func.isRequired,
  navigate: PropTypes.func.isRequired,
};

HomeList.defaultProps = {
  homes: [],
  loading: false,
};

const mapStateToProps = (state) => {
  const { homes, loading } = state.home;
  return { homes, loading };
};

const mapDispatchToProps = {
  listHomes: listHomes.init,
  navigate,
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeList);
