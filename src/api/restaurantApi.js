import axios from "axios";

const API = "http://localhost:5000/api/restaurants";

// lấy tất cả nhà hàng
export const getRestaurants = () => axios.get(API);

// lấy chi tiết nhà hàng
export const getRestaurantById = (id) => axios.get(`${API}/${id}`);

// search nhà hàng
export const searchRestaurant = (params) =>
  axios.get(`${API}/search`, { params });

// tạo nhà hàng
export const createRestaurant = (data) => axios.post(API, data);

// update nhà hàng
export const updateRestaurant = (id, data) => axios.put(`${API}/${id}`, data);

// xóa nhà hàng
export const deleteRestaurant = (id) => axios.delete(`${API}/${id}`);
