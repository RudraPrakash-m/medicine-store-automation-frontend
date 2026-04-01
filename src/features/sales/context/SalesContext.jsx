import { createContext, useContext, useState } from "react";
import * as api from "../../../api/salesApi";

const SalesContext = createContext();
export const useSales = () => useContext(SalesContext);

export const SalesProvider = ({ children }) => {
  const [revenue, setRevenue] = useState(0);

  const fetchRevenue = async () => {
    const res = await api.getRevenue();
    setRevenue(res.data.revenue);
  };

  const createSale = async (data) => {
    await api.recordSale(data);
    await fetchRevenue();
  };

  return (
    <SalesContext.Provider value={{ revenue, createSale, fetchRevenue }}>
      {children}
    </SalesContext.Provider>
  );
};