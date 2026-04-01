import React from "react";
import { useVendor } from "../context/VendorContext";
import { FaUser, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

const VendorList = () => {
  const { vendors, deleteVendor } = useVendor();

  const handleDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p className="mb-2">Delete this vendor?</p>
          <div className="flex gap-2">
            <button
              onClick={async () => {
                try {
                  await deleteVendor(id);
                  toast.success("Vendor deleted 🗑️");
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
      { autoClose: false, closeOnClick: false },
    );
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      {/* <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Vendors</h2>
        <span className="text-sm text-gray-500">{vendors.length} total</span>
      </div> */}

      {/* Empty */}
      {vendors.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          No vendors added yet
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
          {vendors.map((vendor) => (
            <div
              key={vendor._id}
              className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition flex justify-between items-start"
            >
              {/* Left */}
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-full">
                  <FaUser />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">{vendor.name}</h3>
                  <p className="text-sm text-gray-500">
                    {vendor.address || "No address"}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <button
                onClick={() => handleDelete(vendor._id)}
                className="text-red-500 hover:text-red-600 transition"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VendorList;
