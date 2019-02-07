import { orderBy } from 'lodash';
import provinces from 'philippines/provinces';
import cities from 'philippines/cities';

const propertyTypes = [
  { value: 'house', text: 'House' },
  { value: 'land', text: 'Land' },
  { value: 'condo', text: 'Condominium' },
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
  (city, index) => ({
    ...city,
    value: city.name,
    text: city.name,
    key: index,
    city: true,
  }),
), 'value', 'asc');

export {
  propertyTypes,
  propertyTypeFilters,
  bedBathOptions,
  PHProvinces,
  PHCities,
};
