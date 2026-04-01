import API from "./axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api/medicine",
// });

// CREATE
export const addMedicine = (data) => API.post("/medicines", data);

// READ
export const getAllMedicines = () => API.get("/medicines");
export const getLowStock = () => API.get("/medicines/low-stock");
export const getExpired = () => API.get("/medicines/expired");

// CHECK STOCK
export const checkStock = (code) => API.get(`/medicines/stock/${code}`);

// UPDATE
export const updateMedicine = (id, data) =>
  API.put(`/medicines/${id}`, data);

// DELETE
export const deleteMedicine = (id) =>
  API.delete(`/medicines/${id}`);