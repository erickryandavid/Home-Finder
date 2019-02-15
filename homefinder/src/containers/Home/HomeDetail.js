import React from 'react';
import Humanize from 'humanize-plus';
import moment from 'moment';
import PropTypes from 'prop-types';
import ImageGallery from 'react-image-gallery';
import { connect } from 'react-redux';
import { Button, Form, Header, Icon, Label, List, Modal, TextArea } from 'semantic-ui-react';

import { fetchRoomMessages, addRoomMessage } from '../../actions/chat';
import HomesMap from '../../components/Home/HomesMap';
import ChatRoom from '../../components/Home/ChatRoom';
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
      roomName: '',
      subscribed: false,
    };
  }

  componentWillReceiveProps(props) {
    const { subscribed } = this.state;
    const { user, contactPerson, drone, rooms, fetchRoomMessages, addRoomMessage } = props;

    if (!subscribed && user && contactPerson && drone) {
      const roomName = `observable-${user.slug}-${contactPerson.slug}-room`;
      const room = drone.subscribe(roomName);
      this.setState({ roomName, subscribed: true });

      const roomObj = rooms.find(r => r.name === roomName);
      if (roomObj) {
        const roomId = roomObj.id;
        fetchRoomMessages(roomId);
        room.on('data', (data, sender) => {
          const messageData = {
            roomId: parseInt(roomId, 10),
            message: data,
            from: sender.clientData.id,
            created: moment().valueOf(),
          };
          addRoomMessage(roomId, messageData);
        });
      }
    }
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

  handleSendMessage = (message) => {
    const { drone } = this.props;
    const { roomName } = this.state;
    if (drone) {
      drone.publish({
        room: roomName,
        message,
      });
    }
  };

  render() {
    const { history, home, contactPerson, users, roomMessages } = this.props;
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
          <Form className={styles.contactForm}>
            <Header as="h3">Learn more about this property</Header>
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
            <ChatRoom
              messages={roomMessages}
              users={users}
              onSendMessage={this.handleSendMessage}
            />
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
  drone: PropTypes.object,
  home: PropTypes.object,
  contactPerson: PropTypes.object,
  user: PropTypes.object,
  rooms: PropTypes.array,
  roomMessages: PropTypes.array,
  fetchRoomMessages: PropTypes.func.isRequired,
  addRoomMessage: PropTypes.func.isRequired,
  users: PropTypes.array,
};

HomeDetail.defaultProps = {
  drone: null,
  home: {},
  contactPerson: {},
  user: null,
  rooms: [],
  roomMessages: [],
  users: [],
};

const mapStateToProps = (state, props) => {
  const {
    auth: { user },
    chat: { rooms, roomMessages },
    home: { homes },
    user: { users },
  } = state;

  const id = parseInt(props.match.params.houseId, 10);
  const home = homes.find(u => u.id === id);
  const contactPerson = users.find(u => u.id === home.contactPersonId);

  return {
    user,
    rooms,
    roomMessages,
    home,
    contactPerson,
    users,
  };
};

const mapDispatchToProps = {
  fetchRoomMessages: fetchRoomMessages.init,
  addRoomMessage: addRoomMessage.init,
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeDetail);
