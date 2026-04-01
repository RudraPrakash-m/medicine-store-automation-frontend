import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { MedicineProvider } from "./features/medicine/context/MedicineContext";
import { VendorProvider } from "./features/vendor/context/VendorContext";
import { SalesProvider } from "./features/sales/context/SalesContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <MedicineProvider>
    <VendorProvider>
      <SalesProvider>
        <App />
      </SalesProvider>
    </VendorProvider>
  </MedicineProvider>
);