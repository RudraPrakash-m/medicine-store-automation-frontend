import { useMedicine } from "../context/MedicineContext";
import { FaExclamationTriangle } from "react-icons/fa";

const LowStockList = () => {
  const { lowStock } = useMedicine();

  return (
    <div className="bg-white border rounded-xl shadow-sm p-5">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <FaExclamationTriangle className="text-red-500" />
        <h2 className="text-lg font-semibold text-red-600">
          Low Stock Alerts
        </h2>
      </div>

      {/* Empty State */}
      {lowStock.length === 0 ? (
        <div className="text-center py-6 text-gray-500">
          All medicines are sufficiently stocked ✅
        </div>
      ) : (
        <div className="space-y-3">
          {lowStock.map((m) => (
            <div
              key={m._id}
              className="flex items-center justify-between p-3 rounded-lg border bg-red-50 hover:bg-red-100 transition"
            >
              {/* Name */}
              <div>
                <p className="font-medium text-gray-800">{m.name}</p>
                <p className="text-xs text-gray-500">
                  Threshold: {m.threshold}
                </p>
              </div>

              {/* Quantity Badge */}
              <span className="text-sm font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-full">
                {m.quantity} left
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LowStockList;