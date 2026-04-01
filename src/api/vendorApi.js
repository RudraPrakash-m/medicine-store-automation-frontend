import API from "./axios";

export const addVendor = (data) => API.post("/vendors", data);

export const deleteVendorApi = (id) => {
  return API.delete(`/vendors/${id}`);
};