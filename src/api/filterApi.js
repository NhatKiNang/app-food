import axios from "axios";

const API = "http://localhost:5000/api";

export const getLocations = () => axios.get(`${API}/locations`);

export const getCategories = () => axios.get(`${API}/categories`);

export const getServices = () => axios.get(`${API}/services`);
