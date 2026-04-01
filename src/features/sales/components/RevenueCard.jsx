import React, { useEffect, useState } from "react";
import { FaRupeeSign } from "react-icons/fa";
import { useSales } from "../context/SalesContext";

const RevenueCard = () => {
  const { revenue, fetchRevenue } = useSales();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      await fetchRevenue();
      setLoading(false);
    };
    loadData();
  }, []);

  return (
    <div className="bg-white border rounded-xl shadow-sm p-5 flex items-center justify-between hover:shadow-md transition">
      {/* Left */}
      <div className="flex items-center gap-4">
        <div className="bg-green-100 text-green-600 p-3 rounded-lg text-xl">
          <FaRupeeSign />
        </div>

        <div>
          <p className="text-sm text-gray-500">Total Revenue</p>

          {loading ? (
            <div className="h-6 w-24 bg-gray-200 animate-pulse rounded mt-1"></div>
          ) : (
            <h2 className="text-3xl font-bold text-gray-800">₹{revenue}</h2>
          )}
        </div>
      </div>

      {/* Optional Right (Status Badge) */}
      {!loading && (
        <span className="text-xs font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">
          Updated
        </span>
      )}
    </div>
  );
};

export default RevenueCard;
