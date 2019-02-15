import React from 'react';
import PropTypes from 'prop-types';
import { Form, List } from 'semantic-ui-react';

class ChatRoom extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      messageText: '',
    };
  }

  handleSendMessage = () => {
    const { messageText } = this.state;
    this.props.onSendMessage(messageText);
    this.setState({ messageText: '' });
  };

  renderMessage = (messageObj) => {
    const { users } = this.props;
    const user = users.find(u => u.id === messageObj.from);
    const { id: messageId, message } = messageObj;
    return (
      <List.Item key={messageId}>
        <List.Content>
          <List.Header>{user ? user.slug : 'anonymous'}</List.Header>
          <List.Description>{message}</List.Description>
        </List.Content>
      </List.Item>
    );
  };

  render() {
    const { messages } = this.props;
    const { messageText } = this.state;
    return (
      <React.Fragment>
        <List>
          {messages.map(message => this.renderMessage(message))}
        </List>
        <Form onSubmit={this.handleSendMessage}>
          <Form.Input
            fluid
            name="messageText"
            value={messageText}
            placeholder="Type your message here"
            onChange={(e, { value }) => this.setState({ messageText: value })}
          />
        </Form>
      </React.Fragment>
    );
  }
}

ChatRoom.propTypes = {
  messages: PropTypes.array,
  users: PropTypes.array,
  onSendMessage: PropTypes.func.isRequired,
};

ChatRoom.defaultProps = {
  messages: [],
  users: [],
};

export default ChatRoom;
