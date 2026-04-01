import React, { useState } from "react";
import { useSales } from "../context/SalesContext";
import { useMedicine } from "../../medicine/context/MedicineContext";
import Button from "../../../components/ui/Button";
import { toast } from "react-toastify";

const SalesForm = () => {
  const { createSale } = useSales();
  const { medicines } = useMedicine();

  const [form, setForm] = useState({
    medicineId: "",
    quantity: "",
  });

  const [loading, setLoading] = useState(false);

  const selectedMedicine = medicines.find((m) => m._id === form.medicineId);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.medicineId || !form.quantity) {
      return toast.error("All fields are required");
    }

    if (selectedMedicine && Number(form.quantity) > selectedMedicine.quantity) {
      return toast.error("Quantity exceeds available stock");
    }

    try {
      setLoading(true);

      await createSale({
        medicineId: form.medicineId,
        quantity: Number(form.quantity),
      });

      toast.success("Sale recorded successfully 💰");

      setForm({ medicineId: "", quantity: "" });
    } catch (err) {
      const message =
        err.response?.data?.msg ||
        err.response?.data?.error ||
        "Failed to record sale";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border rounded-xl shadow-sm p-6 max-w-lg">
      <h2 className="text-xl font-semibold mb-5">Record Sale</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Medicine Select */}
        <div>
          <label className="text-sm text-gray-600">Medicine</label>
          <select
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.medicineId}
            onChange={(e) => setForm({ ...form, medicineId: e.target.value })}
          >
            <option value="">Select Medicine</option>

            {medicines.map((m) => (
              <option key={m._id} value={m._id}>
                {m.name} | ₹{m.sellingPrice} | Stock: {m.quantity}
              </option>
            ))}
          </select>
        </div>

        {/* Medicine Info */}
        {selectedMedicine && (
          <div className="grid grid-cols-2 gap-3 text-sm bg-gray-50 p-4 rounded-lg border">
            <p>
              <span className="text-gray-500">Stock:</span>{" "}
              {selectedMedicine.quantity}
            </p>

            <p>
              <span className="text-gray-500">Price:</span> ₹
              {selectedMedicine.sellingPrice}
            </p>

            <p>
              <span className="text-gray-500">Expiry:</span>{" "}
              {selectedMedicine.expiryDate
                ? new Date(selectedMedicine.expiryDate).toLocaleDateString()
                : "N/A"}
            </p>

            <p>
              <span className="text-gray-500">Vendor:</span>{" "}
              {selectedMedicine.vendor?.name || "N/A"}
            </p>

            <p>
              <span className="text-gray-500">Batch:</span>{" "}
              {selectedMedicine.batchNumber || "N/A"}
            </p>

            <p>
              <span className="text-gray-500">Threshold:</span>{" "}
              {selectedMedicine.threshold}
            </p>
          </div>
        )}

        {/* Quantity */}
        <div>
          <label className="text-sm text-gray-600">Quantity</label>
          <input
            type="number"
            placeholder="Enter quantity"
            className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />
        </div>

        {/* Total */}
        {selectedMedicine && form.quantity && (
          <div className="bg-green-50 border border-green-200 p-3 rounded-md">
            <p className="text-green-700 font-semibold">
              Total: ₹{Number(form.quantity) * selectedMedicine.sellingPrice}
            </p>
          </div>
        )}

        {/* Submit */}
        <Button type="submit" loading={loading} className="w-full">
          Record Sale
        </Button>
      </form>
    </div>
  );
};

export default SalesForm;
