import { useState } from "react";
import { checkStock } from "../../../api/medicineApi";
import { useMedicine } from "../../medicine/context/MedicineContext";
import { toast } from "react-toastify";

const CheckStock = () => {
  const { medicines } = useMedicine();

  const [selectedCode, setSelectedCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const selectedMedicine = medicines.find((m) => m.code === selectedCode);

  const handleCheck = async () => {
    if (!selectedCode) {
      return toast.error("Please select a medicine");
    }

    try {
      setLoading(true);

      const res = await checkStock(selectedCode);
      setResult(res.data);

      toast.success("Stock fetched successfully");
    } catch (err) {
      setResult(null);
      toast.error("Medicine not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border rounded-xl shadow-sm p-5 max-w-md">
      {/* Header */}
      <h2 className="text-lg font-semibold mb-4">Check Stock</h2>

      {/* Select */}
      <select
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={selectedCode}
        onChange={(e) => {
          setSelectedCode(e.target.value);
          setResult(null);
        }}
      >
        <option value="">Select Medicine</option>

        {medicines.map((m) => (
          <option key={m._id} value={m.code}>
            {m.name} | ₹{m.sellingPrice}
          </option>
        ))}
      </select>

      {/* Medicine Info */}
      {selectedMedicine && (
        <div className="mt-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-md">
          <p>Batch: {selectedMedicine.batchNumber || "N/A"}</p>
          <p>
            Exp:{" "}
            {selectedMedicine.expiryDate
              ? new Date(selectedMedicine.expiryDate).toLocaleDateString()
              : "N/A"}
          </p>
        </div>
      )}

      {/* Button */}
      <button
        onClick={handleCheck}
        disabled={loading}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition disabled:opacity-50"
      >
        {loading ? "Checking..." : "Check Stock"}
      </button>

      {/* Result */}
      {result && (
        <div
          className={`mt-4 p-4 rounded-md border text-sm ${
            result.belowThreshold
              ? "bg-red-50 border-red-200 text-red-600"
              : "bg-green-50 border-green-200 text-green-600"
          }`}
        >
          <p className="font-medium">Quantity: {result.quantity}</p>

          {result.belowThreshold ? (
            <p className="mt-1 font-semibold">⚠ Low Stock – Restock Soon</p>
          ) : (
            <p className="mt-1 font-semibold">✅ Stock is sufficient</p>
          )}
        </div>
      )}
    </div>
  );
};

export default CheckStock;
