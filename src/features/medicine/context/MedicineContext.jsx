import { createContext, useContext, useEffect, useState } from "react";
import * as api from "../../../api/medicineApi";

const MedicineContext = createContext();
export const useMedicine = () => useContext(MedicineContext);

export const MedicineProvider = ({ children }) => {
  const [medicines, setMedicines] = useState([]);

  const fetchMedicines = async () => {
    const res = await api.getAllMedicines();
    setMedicines(res.data);
  };

  const createMedicine = async (data) => {
    await api.addMedicine(data);
    fetchMedicines();
  };

  const removeMedicine = async (id) => {
    await api.deleteMedicine(id);
    fetchMedicines();
  };

  const editMedicine = async (id, data) => {
    await api.updateMedicine(id, data);
    fetchMedicines();
  };

  // ✅ Derived state (ALWAYS correct)
  const lowStock = medicines.filter((m) => m.quantity < m.threshold);

  const expired = medicines.filter(
    (m) => m.expiryDate && new Date(m.expiryDate) < new Date(),
  );

  useEffect(() => {
    fetchMedicines();
  }, []);

  return (
    <MedicineContext.Provider
      value={{
        medicines,
        lowStock,
        expired,
        createMedicine,
        removeMedicine,
        editMedicine,
      }}
    >
      {children}
    </MedicineContext.Provider>
  );
};
