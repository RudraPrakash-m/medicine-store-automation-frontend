import { createContext, useContext, useState, useEffect } from "react";
import API from "../../../api/axios";
import { addVendor, deleteVendorApi } from "../../../api/vendorApi";

const VendorContext = createContext();
export const useVendor = () => useContext(VendorContext);

export const VendorProvider = ({ children }) => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 FETCH vendors from backend
  const fetchVendors = async () => {
    try {
      setLoading(true);
      const res = await API.get("/vendors");
      setVendors(res.data);
    } catch (err) {
      console.error("Failed to fetch vendors", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteVendor = async (id) => {
    try {
      // console.log(id);

      await deleteVendorApi(id);
      setVendors((prev) => prev.filter((v) => v._id !== id));
    } catch (err) {
      console.error("Failed to delete vendor", err);
      throw err; // 🔥 important for toast handling
    }
  };

  // 🔥 CREATE vendor
  const createVendor = async (data) => {
    try {
      const res = await addVendor(data);
      setVendors((prev) => [...prev, res.data]);
    } catch (err) {
      console.error("Failed to add vendor", err);
    }
  };

  // 🔥 LOAD on app start
  useEffect(() => {
    fetchVendors();
  }, []);

  return (
    <VendorContext.Provider
      value={{ vendors, createVendor, fetchVendors, loading, deleteVendor }}
    >
      {children}
    </VendorContext.Provider>
  );
};
