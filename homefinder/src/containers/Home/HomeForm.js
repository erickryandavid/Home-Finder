/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/label-has-for */

import React from 'react';
import PropTypes from 'prop-types';
import ImageUploader from 'react-images-upload';
import { connect } from 'react-redux';
import { Button, Form, Header, Input, Step } from 'semantic-ui-react';

import HomesMap from '../../components/Home/HomesMap';
import { propertyTypes, PHProvinces, PHCities } from './constants';
import styles from './styles.module.scss';

const steps = [
  { title: 'Property Details', icon: 'home' },
  { title: 'Photos', icon: 'photo' },
  { title: 'Location', icon: 'map marker alternate' },
  { title: 'Contact Details', icon: 'phone' },
];

class HomeForm extends React.Component {
  constructor(props) {
    super(props);
    const { user } = props;
    this.state = {
      activeStep: 0,
      type: propertyTypes[0].value,
      title: '',
      description: '',
      price: 0,
      province: '',
      city: '',
      address: '',
      latitude: '',
      longitude: '',
      pictures: [],
      contactName: user ? user.name : '',
      contactEmail: user ? user.email : '',
      contactNumber: user ? user.phone : '',
    };
  }

  handleStepClick = (e, { title }) => this.setState({ activeStep: title });

  setStep = (step) => this.setState({ activeStep: step });

  handlePropertyDetailsStep = () => this.setState({ activeStep: 0 });

  handlePhotosStep = () => this.setState({ activeStep: 1 });

  handleLocationStep = () => this.setState({ activeStep: 2 });

  handleContactDetailsStep = () => this.setState({ activeStep: 3 });

  handleChange = (e, data) => {
    const { name, value } = data;
    this.setState({ [name]: value });
  };

  handleAddPictures = (pictureFiles) => {
    this.setState(prevState => ({
      pictures: prevState.pictures.concat(pictureFiles),
    }));
  };

  handleSubmit = () => {
    console.log('submitted');
  };

  renderSteps = () => {
    const { activeStep } = this.state;
    return (
      <Step.Group size="mini">
        {steps.map((step, i) => (
          <Step
            key={i}
            active={activeStep === i}
            completed={activeStep > i}
            icon={step.icon}
            title={step.title}
            link={activeStep >= i}
            disabled={activeStep < i}
            onClick={() => this.setStep(i)}
          />
        ))}
      </Step.Group>
    );
  };

  renderPropertyDetails = () => {
    const { activeStep, type, title, description, price } = this.state;
    return (
      <Form className={activeStep !== 0 ? styles.hidden : ''}>
        <Form.Dropdown
          selection
          name="type"
          label="Property Type"
          options={propertyTypes}
          value={type}
          onChange={this.handleChange}
        />
        <Form.Input
          name="title"
          label="Title"
          placeholder="e.g. RFO Condo unit at Building X"
          value={title}
          onChange={this.handleChange}
        />
        <Form.TextArea
          name="description"
          label="Description"
          rows={3}
          value={description}
          onChange={this.handleChange}
        />
        <Form.Field>
          <label>Price</label>
          <Input
            name="price"
            type="number"
            value={price}
            label={{ basic: true, content: 'PHP' }}
            onChange={this.handleChange}
          />
        </Form.Field>
        <Button
          floated="right"
          primary
          onClick={this.handlePhotosStep}
        >
          Next
        </Button>
      </Form>
    );
  };

  renderPhotosUpload = () => {
    const { activeStep } = this.state;
    return (
      <Form className={activeStep !== 1 ? styles.hidden : ''}>
        <ImageUploader
          withPreview
          buttonText="Choose Images"
          buttonClassName={styles.uploadImageButton}
          onChange={this.handleAddPictures}
          imgExtension={['.jpg', '.png']}
          label="Upload photos of your home here. Max file size: 5MB. Accepts jpg and png images only."
          maxFileSize={5242880}
        />
        <Button
          floated="left"
          onClick={this.handlePropertyDetailsStep}
        >
          &lt; Back
        </Button>
        <Button
          floated="right"
          primary
          onClick={this.handleLocationStep}
        >
          Next
        </Button>
      </Form>
    );
  };

  renderLocation = () => {
    const { activeStep, province, city, address, latitude, longitude } = this.state;
    return (
      <Form className={activeStep !== 2 ? styles.hidden : ''}>
        <Form.Dropdown
          search
          selection
          name="province"
          label="Province"
          options={PHProvinces}
          value={province}
          onChange={this.handleChange}
        />
        <Form.Dropdown
          search
          selection
          name="city"
          label="City"
          options={PHCities}
          value={city}
          onChange={this.handleChange}
        />
        <Form.Input
          name="address"
          label="Address"
          value={address}
          onChange={this.handleChange}
        />
        <Form.Group widths="equal">
          <Form.Input
            name="latitude"
            label="Latitude"
            type="number"
            value={latitude}
            onChange={this.handleChange}
          />
          <Form.Input
            name="longitude"
            label="Longitude"
            type="number"
            value={longitude}
            onChange={this.handleChange}
          />
        </Form.Group>
        {address && latitude && longitude && (
          <div className={styles.homeMap}>
            <HomesMap
              homes={[{
                address,
                id: address,
                latitude: parseFloat(latitude),
                longitude: parseFloat(longitude),
              }]}
              zoom={14}
            />
          </div>
        )}
        <Button
          floated="left"
          onClick={this.handlePhotosStep}
        >
          &lt; Back
        </Button>
        <Button
          floated="right"
          primary
          onClick={this.handleContactDetailsStep}
        >
          Next
        </Button>
      </Form>
    );
  };

  renderContactDetails = () => {
    const { activeStep, contactName, contactEmail, contactNumber } = this.state;
    return (
      <Form className={activeStep !== 3 ? styles.hidden : ''}>
        <Form.Input
          name="contactName"
          label="Full Name"
          value={contactName}
          onChange={this.handleChange}
        />
        <Form.Input
          name="contactEmail"
          label="Email Address"
          type="email"
          value={contactEmail}
          onChange={this.handleChange}
        />
        <Form.Field>
          <label>Mobile Number</label>
          <Input
            name="contactNumber"
            type="number"
            value={contactNumber}
            label={{ basic: true, content: '+63' }}
            onChange={this.handleChange}
          />
        </Form.Field>
        <Button
          floated="left"
          onClick={this.handleLocationStep}
        >
          &lt; Back
        </Button>
        <Button
          floated="right"
          positive
          onClick={this.handleSubmit}
        >
          Submit
        </Button>
      </Form>
    );
  };

  render() {
    return (
      <div className={styles.homeForm}>
        <Header as="h3">List your Property</Header>
        {this.renderSteps()}
        {this.renderPropertyDetails()}
        {this.renderPhotosUpload()}
        {this.renderLocation()}
        {this.renderContactDetails()}
      </div>
    );
  }
}

HomeForm.propTypes = {
  user: PropTypes.object,
};

HomeForm.defaultProps = {
  user: null,
};

const mapStateToProps = (state) => {
  const { user } = state.auth;
  return { user };
};

export default connect(mapStateToProps)(HomeForm);
