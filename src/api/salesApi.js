import API from "./axios";

export const recordSale = (data) => API.post("/sales", data);
export const getRevenue = () => API.get("/sales/revenue");