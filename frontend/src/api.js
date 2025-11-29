import axios from "axios";

const API_URL = "http://localhost:5000"; 

export const registerUser = (email, password, username) =>
  axios.post(`${API_URL}/register`, { email, password, username });

export const loginUser = (email, password) =>
  axios.post(`${API_URL}/login`, { email, password });
