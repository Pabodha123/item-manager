import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5001/api/items'
});

export const getItems = () => API.get('/');
export const createItem = (item) => API.post('/', item);
export const deleteItem = (id) => API.delete(`/${id}`);