import { sortOptions } from '../../containers/Home/constants';
import { callApi } from './base';

export const listHomes = ({ data }) => {
  const { q, type, bed, bath, minPrice, maxPrice, sort } = data;
  const sortUrl = sortOptions.find(i => i.value === sort).apiurl;
  let url = `homes?q=${q}&bedrooms_gte=${bed}&bathrooms_gte=${bath}&${sortUrl}`;
  if (type !== '') {
    url += `&type=${type}`;
  }
  if (minPrice !== '') {
    url += `&price_gte=${parseFloat(minPrice)}`;
  }
  if (maxPrice !== '') {
    url += `&price_lte=${parseFloat(maxPrice)}`;
  }
  return callApi(url);
};

export const addHome = data => callApi(
  'homes',
  'POST',
  { 'Content-Type': 'application/json' },
  JSON.stringify(data),
);
