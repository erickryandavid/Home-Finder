/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/label-has-for */

import React from 'react';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import ImageUploader from 'react-images-upload';
import { connect } from 'react-redux';
import { Button, Form, Header, Input, Step } from 'semantic-ui-react';

import { addHome } from '../../actions/home';
import HomesMap from '../../components/Home/HomesMap';
import { propertyTypes, PHProvinces, PHCities } from './constants';
import styles from './styles.module.scss';

const steps = [
  { title: 'Property Details', icon: 'home' },
  { title: 'Photos', icon: 'photo' },
  { title: 'Location', icon: 'map marker alternate' },
  { title: 'Review', icon: 'file' },
];

class HomeForm extends React.Component {
  constructor(props) {
    super(props);
    const { user } = props;
    this.state = {
      activeStep: 0,
      type: propertyTypes[0].value,
      description: '',
      price: 0,
      bedrooms: 0,
      bathrooms: 0,
      floors: 0,
      floorArea: 0,
      lotArea: 0,
      province: '',
      city: '',
      address: '',
      latitude: '',
      longitude: '',
      pictures: [],
      contactPerson: user ? user.name : '',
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
    const { addHome, user } = this.props;
    const homeData = {
      ...this.state,
      contactPersonId: parseInt(user.id, 10),
      bedrooms: parseInt(this.state.bedrooms, 10),
      bathrooms: parseInt(this.state.bathrooms, 10),
      floors: parseInt(this.state.floors, 10),
      floorArea: parseFloat(this.state.floorArea),
      lotArea: parseFloat(this.state.lotArea),
      price: parseFloat(this.state.price),
      latitude: parseFloat(this.state.latitude),
      longitude: parseFloat(this.state.longitude),
      pictures: [
        {
          original: 'https://ap.rdcpix.com/267513272/dbc623fb07abf8893d1a44d84b0bb458l-m0xd-w1020_h770_q80.jpg',
          thumbnail: 'https://ap.rdcpix.com/267513272/dbc623fb07abf8893d1a44d84b0bb458l-m0xd-w1020_h770_q80.jpg',
        },
        {
          original: 'https://ap.rdcpix.com/97237974/dbc623fb07abf8893d1a44d84b0bb458l-m1xd-w1020_h770_q80.jpg',
          thumbnail: 'https://ap.rdcpix.com/97237974/dbc623fb07abf8893d1a44d84b0bb458l-m1xd-w1020_h770_q80.jpg',
        },
      ],
    };
    addHome(homeData);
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
    const {
      activeStep,
      type,
      description,
      price,
      bedrooms,
      bathrooms,
      floors,
      floorArea,
      lotArea,
    } = this.state;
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
        {type !== 'condo' && type !== 'land' && type !== 'apartment' && (
          <Form.Input
            name="floors"
            label="# of Floors"
            type="number"
            value={floors}
            onChange={this.handleChange}
          />
        )}
        {type !== 'land' && (
          <Form.Group widths="equal">
            <Form.Input
              name="bedrooms"
              label="# of Bedrooms"
              type="number"
              value={bedrooms}
              onChange={this.handleChange}
            />
            <Form.Input
              name="bathrooms"
              label="# of Bathrooms"
              type="number"
              value={bathrooms}
              onChange={this.handleChange}
            />
          </Form.Group>
        )}
        <Form.Group widths="equal">
          {type !== 'land' && (
            <Form.Input
              name="floorArea"
              label="Floor Area"
              type="number"
              value={floorArea}
              onChange={this.handleChange}
            />
          )}
          {type !== 'condo' && type !== 'apartment' && (
            <Form.Input
              name="lotArea"
              label="Lot Area"
              type="number"
              value={lotArea}
              onChange={this.handleChange}
            />
          )}
        </Form.Group>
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

  renderReview = () => {
    const {
      activeStep,
      type,
      description,
      price,
      bedrooms,
      bathrooms,
      floors,
      floorArea,
      lotArea,
      province,
      city,
      address,
      latitude,
      longitude,
    } = this.state;
    return (
      <div className={classNames(styles.homeReview, activeStep !== 3 ? styles.hidden : '')}>
        <div className={styles.homeField}>
          <div className={styles.label}>Property Type:</div>
          <div className={classNames(styles.value, styles.type)}>{type}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Description:</div>
          <div className={styles.value}>{description}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Price:</div>
          <div className={styles.value}>{`PHP ${price}`}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Bedrooms:</div>
          <div className={styles.value}>{bedrooms}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Bathrooms:</div>
          <div className={styles.value}>{bathrooms}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Floors:</div>
          <div className={styles.value}>{floors}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Floor Area:</div>
          <div className={styles.value}>{`${floorArea} sqm`}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Lot Area:</div>
          <div className={styles.value}>{`${lotArea} sqm`}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Province:</div>
          <div className={styles.value}>{province}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>City:</div>
          <div className={styles.value}>{city}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Address:</div>
          <div className={styles.value}>{address}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Latitude:</div>
          <div className={styles.value}>{`${latitude} degrees`}</div>
        </div>
        <div className={styles.homeField}>
          <div className={styles.label}>Longitude:</div>
          <div className={styles.value}>{`${longitude} degrees`}</div>
        </div>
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
      </div>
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
        {this.renderReview()}
      </div>
    );
  }
}

HomeForm.propTypes = {
  user: PropTypes.object,
  addHome: PropTypes.func.isRequired,
};

HomeForm.defaultProps = {
  user: null,
};

const mapStateToProps = (state) => {
  const { user } = state.auth;
  return { user };
};

const mapDispatchToProps = {
  addHome: addHome.init,
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeForm);
