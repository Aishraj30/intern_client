// src/api/homeApi.js
import apiClient from './apiClient';

export const getInternshipsPreview = async (limit = 6) => {
  const { data } = await apiClient.get(`/api/home/internships-preview?limit=${limit}`);
  return data;
};

export const getNotifications = async () => {
  const { data } = await apiClient.get('/api/home/notifications');
  return data;
};

export const getWBLPrograms = async () => {
  const { data } = await apiClient.get('/api/home/wbl-programs');
  return data;
};

export const getOfferLetterInfo = async () => {
  const { data } = await apiClient.get('/api/home/offer-letter-info');
  return data;
};
