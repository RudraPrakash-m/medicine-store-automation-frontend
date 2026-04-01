import React, { useEffect } from "react";
import { FaRupeeSign, FaExclamationTriangle, FaPills } from "react-icons/fa";
import { useSales } from "../features/sales/context/SalesContext";
import { useMedicine } from "../features/medicine/context/MedicineContext";

const Dashboard = () => {
  const { revenue, fetchRevenue } = useSales();
  const { medicines } = useMedicine();

  useEffect(() => {
    fetchRevenue();
  }, []);

  const lowStock = medicines.filter((m) => m.quantity < m.threshold);

  return (
    <div className="space-y-6">
      {/* 🔹 Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Revenue Card */}
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 flex items-center gap-4 border">
          <div className="p-3 rounded-lg bg-green-100 text-green-600 text-xl">
            <FaRupeeSign />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Revenue</p>
            <h2 className="text-2xl font-semibold">₹{revenue}</h2>
          </div>
        </div>

        {/* Medicines */}
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 flex items-center gap-4 border">
          <div className="p-3 rounded-lg bg-blue-100 text-blue-600 text-xl">
            <FaPills />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Medicines</p>
            <h2 className="text-2xl font-semibold">{medicines.length}</h2>
          </div>
        </div>

        {/* Low Stock */}
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 flex items-center gap-4 border">
          <div className="p-3 rounded-lg bg-red-100 text-red-600 text-xl">
            <FaExclamationTriangle />
          </div>
          <div>
            <p className="text-sm text-gray-500">Low Stock Items</p>
            <h2 className="text-2xl font-semibold">{lowStock.length}</h2>
          </div>
        </div>
      </div>

      {/* 🔻 Low Stock List */}
      <div className="bg-white rounded-xl shadow-sm border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Low Stock Medicines</h2>
          <span className="text-sm text-gray-500">{lowStock.length} items</span>
        </div>

        {lowStock.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p className="text-lg">All stocks are sufficient ✅</p>
          </div>
        ) : (
          <div className="divide-y">
            {lowStock.map((m) => (
              <div
                key={m._id}
                className="flex justify-between items-center py-3 hover:bg-gray-50 px-2 rounded transition"
              >
                <div>
                  <p className="font-medium text-gray-700">{m.name}</p>
                  <p className="text-sm text-gray-400">
                    Threshold: {m.threshold}
                  </p>
                </div>

                <span className="text-sm font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-full">
                  {m.quantity} left
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
