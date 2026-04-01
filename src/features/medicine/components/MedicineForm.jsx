import { useState } from "react";
import { useMedicine } from "../context/MedicineContext";
import { useVendor } from "../../vendor/context/VendorContext";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import { toast } from "react-toastify";

const MedicineForm = () => {
  const { createMedicine } = useMedicine();
  const { vendors } = useVendor();

  const [form, setForm] = useState({
    name: "",
    batchNumber: "",
    expiryDate: "",
    quantity: "",
    threshold: "",
    vendor: "",
    purchasePrice: "",
    sellingPrice: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.quantity || !form.threshold || !form.sellingPrice) {
      return toast.error("Please fill all required fields");
    }

    try {
      setLoading(true);

      await createMedicine({
        ...form,
        quantity: Number(form.quantity),
        threshold: Number(form.threshold),
        purchasePrice: Number(form.purchasePrice),
        sellingPrice: Number(form.sellingPrice),
        vendor: form.vendor || null,
      });

      toast.success("Medicine added successfully ✅");

      setForm({
        name: "",
        batchNumber: "",
        expiryDate: "",
        quantity: "",
        threshold: "",
        vendor: "",
        purchasePrice: "",
        sellingPrice: "",
      });
    } catch (err) {
      toast.error("Failed to add medicine ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border max-w-2xl">
      <h2 className="text-xl font-semibold mb-6">Add Medicine</h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {/* Name */}
        <Input
          label="Medicine Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        {/* Batch */}
        <Input
          label="Batch Number"
          name="batchNumber"
          value={form.batchNumber}
          onChange={handleChange}
        />

        {/* Expiry */}
        <Input
          label="Expiry Date"
          type="date"
          name="expiryDate"
          value={form.expiryDate}
          onChange={handleChange}
        />

        {/* Quantity */}
        <Input
          label="Quantity"
          type="number"
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
        />

        {/* Threshold */}
        <Input
          label="Threshold"
          type="number"
          name="threshold"
          value={form.threshold}
          onChange={handleChange}
        />

        {/* Vendor */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Vendor</label>
          <select
            name="vendor"
            value={form.vendor}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Vendor</option>
            {vendors.map((v) => (
              <option key={v._id} value={v._id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        {/* Purchase */}
        <Input
          label="Purchase Price"
          type="number"
          name="purchasePrice"
          value={form.purchasePrice}
          onChange={handleChange}
        />

        {/* Selling */}
        <Input
          label="Selling Price"
          type="number"
          name="sellingPrice"
          value={form.sellingPrice}
          onChange={handleChange}
        />

        {/* Submit */}
        <div className="md:col-span-2">
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Adding..." : "Add Medicine"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default MedicineForm;
