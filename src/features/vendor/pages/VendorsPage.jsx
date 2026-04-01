import VendorForm from "../components/VendorForm";
import VendorList from "../components/VendorList";

const VendorsPage = () => {
  return (
    <div className="space-y-6">
      {/* 🔹 Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-1 bg-white border rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold mb-4">Add Vendor</h2>
          <VendorForm />
        </div>

        {/* List */}
        <div className="lg:col-span-2 bg-white border rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold mb-4">Vendors</h2>
          <VendorList />
        </div>
      </div>
    </div>
  );
};

export default VendorsPage;
