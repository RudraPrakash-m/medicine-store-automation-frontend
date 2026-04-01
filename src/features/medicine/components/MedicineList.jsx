import { useState } from "react";
import { useMedicine } from "../context/MedicineContext";
import { toast } from "react-toastify";

const MedicineList = () => {
  const { medicines, removeMedicine, editMedicine } = useMedicine();
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("");

  const handleChange = (e) => {
    setEditing({
      ...editing,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    if (!editing.name || !editing.quantity || !editing.threshold) {
      return toast.error("Required fields missing");
    }

    try {
      setLoading(true);

      await editMedicine(editing._id, {
        ...editing,
        quantity: Number(editing.quantity),
        threshold: Number(editing.threshold),
        purchasePrice: Number(editing.purchasePrice),
        sellingPrice: Number(editing.sellingPrice),
      });

      toast.success("Medicine updated ✅");
      setEditing(null);
    } catch (err) {
      toast.error("Update failed ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p className="mb-2">Delete this medicine?</p>
          <div className="flex gap-2">
            <button
              onClick={async () => {
                try {
                  await removeMedicine(id);
                  toast.success("Medicine deleted 🗑️");
                } catch {
                  toast.error("Delete failed ❌");
                }
                closeToast();
              }}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Yes
            </button>

            <button
              onClick={closeToast}
              className="bg-gray-300 px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        autoClose: false,
        closeOnClick: false,
      },
    );
  };

  const filteredMedicines = medicines
    .filter((m) => {
      const term = search.toLowerCase().trim();

      const matchesSearch =
        m.name?.toLowerCase().includes(term) ||
        m.batchNumber?.toLowerCase().includes(term) ||
        m.vendor?.name?.toLowerCase().includes(term);

      const matchesStock = lowStockOnly
        ? Number(m.quantity) <= Number(m.threshold)
        : true;

      return matchesSearch && matchesStock;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price") return b.sellingPrice - a.sellingPrice;
      if (sortBy === "quantity") return b.quantity - a.quantity;
      return 0;
    });

  return (
    <>
      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <input
          type="text"
          placeholder="Search medicine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border px-3 py-2 rounded-md"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border px-3 py-2 rounded-md"
        >
          <option value="">Sort</option>
          <option value="name">Name</option>
          <option value="price">Price (High → Low)</option>
          <option value="quantity">Quantity (High → Low)</option>
        </select>

        <button
          onClick={() => setLowStockOnly((prev) => !prev)}
          className={`px-4 py-2 rounded-md ${
            lowStockOnly ? "bg-red-500 text-white" : "bg-gray-200"
          }`}
        >
          Low Stock
        </button>
      </div>
      {/* LIST */}
      {filteredMedicines.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          No medicines found
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMedicines.map((m) => (
            <div
              key={m._id}
              className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              <h2 className="font-semibold text-lg mb-1">{m.name}</h2>

              <p className="text-sm text-gray-500">
                Batch: {m.batchNumber || "N/A"}
              </p>

              <div className="mt-3 space-y-1 text-sm">
                <p>Qty: {m.quantity}</p>
                <p>Threshold: {m.threshold}</p>
                <p className="font-medium">₹{m.sellingPrice}</p>
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Vendor: {m.vendor?.name || "N/A"}
              </p>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => setEditing(m)}
                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white text-sm py-2 rounded-md transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(m._id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm py-2 rounded-md transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-6">
            {/* Header */}
            <h2 className="text-xl font-semibold mb-6">Edit Medicine</h2>

            {/* Form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="text-sm text-gray-600">Medicine Name</label>
                <input
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                  name="name"
                  value={editing.name}
                  onChange={handleChange}
                />
              </div>

              {/* Batch */}
              <div>
                <label className="text-sm text-gray-600">Batch Number</label>
                <input
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1"
                  name="batchNumber"
                  value={editing.batchNumber}
                  onChange={handleChange}
                />
              </div>

              {/* Expiry */}
              <div>
                <label className="text-sm text-gray-600">Expiry Date</label>
                <input
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1"
                  type="date"
                  name="expiryDate"
                  value={editing.expiryDate?.substring(0, 10)}
                  onChange={handleChange}
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="text-sm text-gray-600">Quantity</label>
                <input
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1"
                  type="number"
                  name="quantity"
                  value={editing.quantity}
                  onChange={handleChange}
                />
              </div>

              {/* Threshold */}
              <div>
                <label className="text-sm text-gray-600">Threshold</label>
                <input
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1"
                  type="number"
                  name="threshold"
                  value={editing.threshold}
                  onChange={handleChange}
                />
              </div>

              {/* Purchase */}
              <div>
                <label className="text-sm text-gray-600">Purchase Price</label>
                <input
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1"
                  type="number"
                  name="purchasePrice"
                  value={editing.purchasePrice}
                  onChange={handleChange}
                />
              </div>

              {/* Selling */}
              <div className="md:col-span-2">
                <label className="text-sm text-gray-600">Selling Price</label>
                <input
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1"
                  type="number"
                  name="sellingPrice"
                  value={editing.sellingPrice}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSave}
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-md transition"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>

              <button
                onClick={() => setEditing(null)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-black py-2 rounded-md transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MedicineList;
