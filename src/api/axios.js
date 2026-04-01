import axios from "axios";

const API = axios.create({
  baseURL: "https://medicine-store-automation-backend.onrender.com/api",
});

export default API;