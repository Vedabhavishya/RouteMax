// src/api/parcelService.js

import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/parcels';

// Fetch all parcels
export const getAllParcels = () => {
  return axios.get(`${BASE_URL}/all`);
};

// Create a new parcel
export const createParcel = (parcelData, adminEmail, adminPassword) => {
  return axios.post(
    `${BASE_URL}/admin/add?email=${adminEmail}&password=${adminPassword}`,
    parcelData
  );
};

// Update a parcel by ID
export const updateParcel = (id, updatedData, adminEmail, adminPassword) => {
  return axios.put(
    `${BASE_URL}/admin/update/${id}?email=${adminEmail}&password=${adminPassword}`,
    updatedData
  );
};

// Delete a parcel by ID
export const deleteParcel = (id, adminEmail, adminPassword) => {
  return axios.delete(
    `${BASE_URL}/admin/delete/${id}?email=${adminEmail}&password=${adminPassword}`
  );
};

// Track parcel using tracking ID and recipient login
export const trackParcel = (trackingId, email, password) => {
  return axios.get(`${BASE_URL}/track/${trackingId}?email=${email}&password=${password}`);
};
