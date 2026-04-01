import MedicineForm from "../components/MedicineForm";
import MedicineList from "../components/MedicineList";
import CheckStock from "../components/CheckStock";
import LowStockList from "../components/LowStockList";
import ExpiredList from "../components/ExpiredList";

const MedicinesPage = () => {
  return (
    <div className="space-y-6">
      {/* 🔹 Top Section (Form + Check Stock) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 bg-white border rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold mb-4">Add Medicine</h2>
          <MedicineForm />
        </div>

        {/* Check Stock */}
        <div className="bg-white border rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold mb-4">Check Stock</h2>
          <CheckStock />
        </div>
      </div>

      {/* 🔸 Alerts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold mb-4 text-red-600">
            Low Stock Alerts
          </h2>
          <LowStockList />
        </div>

        <div className="bg-white border rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold mb-4 text-yellow-600">
            Expired Medicines
          </h2>
          <ExpiredList />
        </div>
      </div>

      {/* 🔻 Full List */}
      <div className="bg-white border rounded-xl shadow-sm p-5">
        <h2 className="text-lg font-semibold mb-4">All Medicines</h2>
        <MedicineList />
      </div>
    </div>
  );
};

export default MedicinesPage;
