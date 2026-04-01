import { useState } from "react";
import { useVendor } from "../context/VendorContext";
import { toast } from "react-toastify";

const VendorForm = () => {
  const { createVendor, vendors } = useVendor();

  const [form, setForm] = useState({ name: "", address: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = form.name.trim();

    if (!name) {
      return toast.error("Vendor name is required");
    }

    // 🔥 FRONTEND DUPLICATE CHECK
    const exists = vendors.some(
      (v) => v.name.toLowerCase() === name.toLowerCase(),
    );

    if (exists) {
      return toast.error("Vendor already exists");
    }

    try {
      setLoading(true);

      await createVendor({ ...form, name });

      toast.success("Vendor added successfully ✅");

      setForm({ name: "", address: "" });
    } catch (err) {
      const message =
        err.response?.data?.error || err.message || "Failed to add vendor";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="text-sm text-gray-600">Vendor Name</label>
        <input
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Enter vendor name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      {/* Address */}
      <div>
        <label className="text-sm text-gray-600">Address</label>
        <input
          className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Enter address (optional)"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
      </div>

      {/* Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-md transition disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add Vendor"}
      </button>
    </form>
  );
};

export default VendorForm;
