import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import MedicinesPage from "../features/medicine/pages/MedicinesPage";
import VendorsPage from "../features/vendor/pages/VendorsPage";
import SalesPage from "../features/sales/pages/SalesPage";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/medicines" element={<MedicinesPage />} />
    <Route path="/vendors" element={<VendorsPage />} />
    <Route path="/sales" element={<SalesPage />} />
  </Routes>
);

export default AppRoutes;