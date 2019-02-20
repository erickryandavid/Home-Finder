import React from 'react';
import PropTypes from 'prop-types';
import { Label } from 'semantic-ui-react';
import GoogleMapReact from 'google-map-react';

const MapLabel = ({ text }) => (
  <Label pointing="below" color="violet">
    {text}
  </Label>
);

MapLabel.propTypes = {
  text: PropTypes.string.isRequired,
};

class HomesMap extends React.Component {
  render() {
    const { homes, center, zoom } = this.props;
    const mapCenter = homes.length === 1 ? { lat: homes[0].latitude, lng: homes[0].longitude } : center;
    return (
      <GoogleMapReact
        bootstrapURLKeys={{ key: 'AIzaSyAjeQqGZBtr410btzfnEhtSSYuP8Jqa2v4' }}
        defaultCenter={center}
        defaultZoom={zoom}
        center={mapCenter}
      >
        {homes.map((home) => (
          <MapLabel
            key={home.id}
            lat={home.latitude}
            lng={home.longitude}
            text={home.address}
          />
        ))}
      </GoogleMapReact>
    );
  }
}

HomesMap.propTypes = {
  homes: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  center: PropTypes.objectOf(PropTypes.number),
  zoom: PropTypes.number,
};

HomesMap.defaultProps = {
  center: { lat: 14.601419, lng: 121.048316 },
  zoom: 12,
};

export default HomesMap;
