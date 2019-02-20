import React from 'react';
import Humanize from 'humanize-plus';
import PropTypes from 'prop-types';
import ImageGallery from 'react-image-gallery';
import { connect } from 'react-redux';
import { Button, Form, Header, Icon, Label, List, Modal, TextArea } from 'semantic-ui-react';

import HomesMap from '../../components/Home/HomesMap';
import MortgageCalculator from '../../components/Home/MortgageCalculator';
import styles from './styles.module.scss';

class HomeDetail extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      contacted: false,
      name: '',
      email: '',
      phone: '',
      message: '',
      contactError: false,
      showNav: false,
      showGallery: false,
    };
  }

  handleChange = (e, data) => {
    const { name, value } = data;
    this.setState({ [name]: value });
  };

  handleContactSubmit = () => {
    const { name, email, phone, message } = this.state;
    if (name !== '' && email !== '' && phone !== '' && message !== '') {
      this.setState({ contactError: false, contacted: true });
    } else {
      this.setState({ contactError: true });
    }
  };

  render() {
    const { history, home, contactPerson } = this.props;
    const {
      contacted,
      name,
      email,
      phone,
      message,
      contactError,
      showNav,
      showGallery,
    } = this.state;

    return (
      <div className={styles.homeDetails}>
        <span onClick={history.goBack} className={styles.back}>
          <Icon name="angle left" />
          Back to Search
        </span>
        <div className={styles.homePicturesForm}>
          <div
            className={styles.homePicturesContainer}
            onMouseOver={() => this.setState({ showNav: true })}
            onMouseLeave={() => this.setState({ showNav: false })}
            onFocus={() => this.setState({ showNav: true })}
          >
            <ImageGallery
              items={home.pictures}
              lazyLoad
              disableSwipe
              disableArrowKeys
              showFullscreenButton={false}
              showPlayButton={false}
              showThumbnails={false}
              showNav={showNav}
              onClick={() => this.setState({ showGallery: true })}
            />
          </div>
          <div className={styles.contactAgent}>
            <Form>
              <Header as="h3">Learn more about the property</Header>
              <Form.Input
                placeholder="Name"
                name="name"
                value={name}
                onChange={this.handleChange}
              />
              {contactError && name === '' && (
                <Label basic color="red" pointing className={styles.inputError}>
                Please enter a value
                </Label>
              )}
              <Form.Input
                placeholder="Email"
                name="email"
                value={email}
                onChange={this.handleChange}
              />
              {contactError && email === '' && (
                <Label basic color="red" pointing className={styles.inputError}>
                  Please enter a value
                </Label>
              )}
              <Form.Input
                placeholder="Phone"
                name="phone"
                value={phone}
                onChange={this.handleChange}
              />
              {contactError && phone === '' && (
                <Label basic color="red" pointing className={styles.inputError}>
                  Please enter a value
                </Label>
              )}
              <TextArea
                rows={2}
                placeholder={`I'm interested in ${home.address}`}
                name="message"
                value={message}
                onChange={this.handleChange}
              />
              {contactError && message === '' && (
                <Label basic color="red" pointing>
                  Please enter a value
                </Label>
              )}
              <Button
                primary
                fluid
                disabled={contacted}
                onClick={this.handleContactSubmit}
              >
                Contact Agent
              </Button>
              {contacted && (
                <p className={styles.contacted}>
                  {`Thank you for your interest! Your message was sent to ${contactPerson.name}. Check your email for their reply.`}
                </p>
              )}
            </Form>
          </div>
        </div>
        <div className={styles.details}>
          <div className={styles.allDetails}>
            <Header as="h2">
              PHP
              {' '}
              {home.price.toLocaleString('en', {
                minimumFractionDigits: 2,
              })}
            </Header>
            <Header as="h3">
              {home.address}
              ,
              {' '}
              {home.city}
            </Header>
            <List horizontal className={styles.areaDetails}>
              <List.Item>
                <strong>
                  {home.type.charAt(0).toUpperCase() + home.type.slice(1)}
                  {' '}
                  for sale:
                </strong>
              </List.Item>
              <List.Item>
                {home.bedrooms}
                {' '}
                {`${Humanize.pluralize(home.bedrooms, 'bedroom')}`}
              </List.Item>
              <List.Item>
                {home.bathrooms}
                {' '}
                {`${Humanize.pluralize(home.bathrooms, 'bathroom')}`}
              </List.Item>
              {home.type === 'house' && (
                <List.Item>
                  {home.floors}
                  {' '}
                  {`${Humanize.pluralize(home.floors, 'floor')}`}
                </List.Item>
              )}
              <List.Item>
                {`Floor Area: ${home.floorArea} sqm`}
              </List.Item>
              {home.type === 'house' && (
                <List.Item>
                  {`Lot Area: ${home.lotArea} sqm`}
                </List.Item>
              )}
            </List>
            <p>
              <strong>Contact Person:</strong>
              {' '}
              {contactPerson.name}
            </p>
            <p>
              <strong>Description:</strong>
              {' '}
              {home.description}
            </p>
            <MortgageCalculator price={home.price} />
          </div>
          <div className={styles.homeMap}>
            <HomesMap homes={[home]} zoom={14} />
          </div>
        </div>
        <Modal
          size="small"
          className={styles.homeImageGallery}
          open={showGallery}
          onClose={() => this.setState({ showGallery: false })}
        >
          <Modal.Content>
            <ImageGallery
              items={home.pictures}
              lazyLoad
              disableSwipe
              disableArrowKeys
              showFullscreenButton={false}
              showPlayButton={false}
              showBullets
            />
          </Modal.Content>
        </Modal>
      </div>
    );
  }
}

HomeDetail.propTypes = {
  history: PropTypes.shape().isRequired,
  home: PropTypes.object,
  contactPerson: PropTypes.object,
};

HomeDetail.defaultProps = {
  home: {},
  contactPerson: {},
};

const mapStateToProps = (state, props) => {
  const {
    home: { homes },
    user: { users },
  } = state;

  const id = parseInt(props.match.params.houseId, 10);
  const home = homes.find(u => u.id === id);
  const contactPerson = users.find(u => u.id === home.contactPersonId);

  return {
    home,
    contactPerson,
  };
};

export default connect(mapStateToProps)(HomeDetail);
