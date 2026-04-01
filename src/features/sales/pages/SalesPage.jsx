import SalesForm from "../components/SalesForm";
import RevenueCard from "../components/RevenueCard";

const SalesPage = () => {
  return (
    <div className="space-y-6">
      {/* 🔹 Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Form */}
        <div className="lg:col-span-2 bg-white border rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold mb-4">Record Sale</h2>
          <SalesForm />
        </div>

        {/* Revenue */}
        <div className="bg-white border rounded-xl shadow-sm p-5 flex flex-col justify-center">
          <RevenueCard />
        </div>
      </div>
    </div>
  );
};

export default SalesPage;
