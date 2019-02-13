import { orderBy } from 'lodash';
import provinces from 'philippines/provinces';
import cities from 'philippines/cities';

const propertyTypes = [
  { value: 'house', text: 'House' },
  { value: 'land', text: 'Land' },
  { value: 'condominium', text: 'Condominium' },
  { value: 'apartment', text: 'Apartment' },
  { value: 'commercial', text: 'Commercial' },
  { value: 'foreclosure', text: 'Foreclosure' },
];

const propertyTypeFilters = [
  { value: '', text: 'Any' },
  ...propertyTypes,
];

const bedBathOptions = [
  { value: 0, text: 'Any' },
  { value: 1, text: '1+' },
  { value: 2, text: '2+' },
  { value: 3, text: '3+' },
];

const PHProvinces = orderBy(provinces.map(
  province => ({
    ...province,
    value: province.name,
    text: province.name,
  }),
), 'value', 'asc');

const PHCities = orderBy(cities.map(
  (city, index) => {
    const name = `${city.name}${city.city ? ' City' : ''}`;
    const cityProvince = PHProvinces.find((p) => p.key === city.province).name;
    const title = `${name}, ${cityProvince}`;
    return {
      ...city,
      title,
      value: name,
      text: name,
      key: index,
      city: '', // override `city` attribute to avoid console error
    };
  },
), 'value', 'asc');

export {
  propertyTypes,
  propertyTypeFilters,
  bedBathOptions,
  PHProvinces,
  PHCities,
};
