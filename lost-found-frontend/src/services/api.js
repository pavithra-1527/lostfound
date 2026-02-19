import axios from "axios";

const API_URL = "http://localhost:8080";

// Get all items
export const getAllItems = () => {
  return axios.get(`${API_URL}/items`);
};

// Report lost item
export const reportLostItem = (item) => {
  return axios.post(`${API_URL}/items/lost`, item);
};

// Report found item
export const reportFoundItem = (item) => {
  return axios.post(`${API_URL}/items/found`, item);
};

// Search items
export const searchItems = (keyword) => {
  return axios.get(`${API_URL}/items/search?keyword=${keyword}`);
};

// Get item by id
export const getItemById = (id) => {
  return axios.get(`${API_URL}/items/${id}`);
};

// Get contact details
export const getContact = (id) => {
  return axios.get(`${API_URL}/items/${id}/contact`);
};
