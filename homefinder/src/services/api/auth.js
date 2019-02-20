import { callApi } from './base';

export const login = (data) => callApi(`users?email=${data.email}`);
