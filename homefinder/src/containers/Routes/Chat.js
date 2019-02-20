import React from 'react';
import classNames from 'classnames';
import moment from 'moment';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Button, Menu } from 'semantic-ui-react';

import { fetchRoomMessages, addRoomMessage } from '../../actions/chat';
import ChatRoom from '../../components/Home/ChatRoom';
import styles from './styles.module.scss';

class Chat extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showChat: false,
      drone: null,
      droneSubscribing: false,
      userRooms: [],
      activeChatRoomId: null,
    };
  }

  componentDidMount() {
    const { user } = this.props;
    if (user) {
      this.initScaleDrone(this.props);
    }
  }

  componentWillReceiveProps(nextProps) {
    const { drone, droneSubscribing } = this.state;
    const { user } = nextProps;

    if (!drone && !droneSubscribing && user) {
      this.initScaleDrone(nextProps);
    } else if (drone && !user) {
      this.setState({
        drone: null,
        droneSubscribing: false,
        userRooms: [],
        activeChatRoomId: null,
      });
    }
  }

  initScaleDrone = (props) => {
    this.setState({ droneSubscribing: true });
    const { user, rooms, fetchRoomMessages } = props;

    const drone = new window.Scaledrone(
      'eICuvWghPoAhGrWN',
      { data: user },
    );
    drone.on('open', error => {
      if (error) {
        return console.error(error);
      }

      const userRooms = rooms.filter((room) => room.name.includes(user.slug));
      this.setState({
        drone,
        userRooms,
        droneSubscribing: false,
        activeChatRoomId: userRooms[0].id,
      });

      userRooms.map((userRoom) => {
        const userRoomId = userRoom.id;
        fetchRoomMessages(userRoomId);

        const room = drone.subscribe(userRoom.name);
        room.on('data', (data, sender) => {
          if (sender.clientData.id !== user.id) {
            fetchRoomMessages(userRoomId);
          }
        });
        return null;
      });

      return null;
    });
  };

  handleShowChatRoom = (e, { id }) => {
    this.setState({ activeChatRoomId: id });
  };

  handleSendMessage = (roomId, roomName, message) => {
    const { drone } = this.state;
    const { user, addRoomMessage } = this.props;
    const messageData = {
      message,
      roomId: parseInt(roomId, 10),
      from: user.id,
      created: moment().valueOf(),
    };
    addRoomMessage(roomId, messageData);
    if (drone) {
      drone.publish({
        room: roomName,
        message,
      });
    }
  };

  render() {
    const { showChat, userRooms, activeChatRoomId } = this.state;
    const { user, roomMessages, users } = this.props;

    return (
      <div className={classNames(styles.chatContainer, !user && styles.hidden)}>
        <div className={classNames(styles.chatRooms, !showChat && styles.hidden)}>
          <div className={styles.chatMates}>
            <Menu fluid vertical tabular>
              {userRooms.map((userRoom) => {
                const chatMateId = userRoom.usersId.find((u) => u !== user.id);
                const chatMateName = users.find((u) => u.id === chatMateId).name;
                return (
                  <Menu.Item
                    key={userRoom.id}
                    id={userRoom.id}
                    name={chatMateName}
                    active={activeChatRoomId === userRoom.id}
                    onClick={this.handleShowChatRoom}
                  />
                );
              })}
            </Menu>
          </div>
          <div className={styles.chatMessages}>
            {userRooms.map((userRoom) => (
              <div className={activeChatRoomId !== userRoom.id ? styles.hidden : null}>
                <ChatRoom
                  key={userRoom.id}
                  roomId={userRoom.id}
                  roomName={userRoom.name}
                  messages={
                    roomMessages.length > 0
                      ? roomMessages.find((room) => room.id === userRoom.id).messages
                      : []
                  }
                  users={users}
                  onSendMessage={this.handleSendMessage}
                />
              </div>
            ))}
          </div>
        </div>
        <Button
          onClick={() => this.setState((prevState) => ({ showChat: !prevState.showChat }))}
        >
          Chat
        </Button>
      </div>
    );
  }
}

Chat.propTypes = {
  user: PropTypes.object,
  rooms: PropTypes.array,
  roomMessages: PropTypes.array,
  users: PropTypes.array,
  fetchRoomMessages: PropTypes.func.isRequired,
  addRoomMessage: PropTypes.func.isRequired,
};

Chat.defaultProps = {
  user: null,
  rooms: [],
  roomMessages: [],
  users: [],
};

const mapStateToProps = (state) => {
  const {
    auth: { user },
    chat: { rooms, roomMessages },
    user: { users },
  } = state;
  return { user, rooms, roomMessages, users };
};

const mapDispatchToProps = {
  fetchRoomMessages: fetchRoomMessages.init,
  addRoomMessage: addRoomMessage.init,
};

export default connect(mapStateToProps, mapDispatchToProps)(Chat);
