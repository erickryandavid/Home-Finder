/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/label-has-for */

import React from 'react';
import ImageUploader from 'react-images-upload';
import { Form, Input, Step } from 'semantic-ui-react';

import { propertyTypes, PHProvinces, PHCities } from './constants';
import styles from './styles.module.scss';

const steps = {
  property: 'Property Details',
  photos: 'Photos',
  location: 'Location',
  contact: 'Contact Details',
};

class HomeForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeStep: steps.property,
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
      contactName: '',
      contactEmail: '',
      contactNumber: '',
    };
  }

  handleStepClick = (e, { title }) => this.setState({ activeStep: title });

  handleChange = (e, data) => {
    const { name, value } = data;
    this.setState({ [name]: value });
  };

  handleAddPictures = (pictureFiles) => {
    this.setState(prevState => ({
      pictures: prevState.pictures.concat(pictureFiles),
    }));
  };

  renderSteps = () => {
    const { activeStep } = this.state;
    return (
      <Step.Group size="mini">
        <Step
          active={activeStep === steps.property}
          icon="home"
          title={steps.property}
          link
          onClick={this.handleStepClick}
        />
        <Step
          active={activeStep === steps.photos}
          icon="photo"
          title={steps.photos}
          link
          onClick={this.handleStepClick}
        />
        <Step
          active={activeStep === steps.location}
          icon="map marker alternate"
          title={steps.location}
          link
          onClick={this.handleStepClick}
        />
        <Step
          active={activeStep === steps.contact}
          icon="phone"
          title={steps.contact}
          link
          onClick={this.handleStepClick}
        />
      </Step.Group>
    );
  };

  renderPropertyDetails = () => {
    const { type, title, description, price } = this.state;
    return (
      <Form>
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
      </Form>
    );
  };

  renderPhotosUpload = () => {
    return (
      <ImageUploader
        withPreview
        buttonText="Choose Images"
        onChange={this.handleAddPictures}
        imgExtension={['.jpg', '.png']}
        label="Upload photos of your home here. Max file size: 5MB. Accepts jpg and png images only."
        maxFileSize={5242880}
      />
    );
  };

  renderLocation = () => {
    const { province, city, address, latitude, longitude } = this.state;
    return (
      <Form>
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
      </Form>
    );
  };

  renderContactDetails = () => {
    const { contactName, contactEmail, contactNumber } = this.state;
    return (
      <Form>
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
      </Form>
    );
  };

  render() {
    const { activeStep } = this.state;
    return (
      <div className={styles.homeForm}>
        {this.renderSteps()}
        {activeStep === steps.property && this.renderPropertyDetails()}
        {activeStep === steps.photos && this.renderPhotosUpload()}
        {activeStep === steps.location && this.renderLocation()}
        {activeStep === steps.contact && this.renderContactDetails()}
      </div>
    );
  }
}

export default HomeForm;
