import apiClient from './apiClient';

export const pingServer = async () => {
  const { data } = await apiClient.get('/');
  return data;
};
