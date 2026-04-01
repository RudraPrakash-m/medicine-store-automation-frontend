import { useMedicine } from "../context/MedicineContext";
import { FaSkullCrossbones } from "react-icons/fa";

const ExpiredList = () => {
  const { expired } = useMedicine();

  return (
    <div className="bg-white border rounded-xl shadow-sm p-5">

      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <FaSkullCrossbones className="text-red-600" />
        <h2 className="text-lg font-semibold text-red-600">
          Expired Medicines
        </h2>
      </div>

      {/* Empty State */}
      {expired.length === 0 ? (
        <div className="text-center py-6 text-gray-500">
          No expired medicines 🎉
        </div>
      ) : (
        <div className="space-y-3">
          {expired.map((m) => (
            <div
              key={m._id}
              className="flex items-center justify-between p-3 rounded-lg border bg-red-50 hover:bg-red-100 transition"
            >
              {/* Name + Date */}
              <div>
                <p className="font-medium text-gray-800">{m.name}</p>
                <p className="text-xs text-gray-500">
                  Expired on{" "}
                  {new Date(m.expiryDate).toLocaleDateString()}
                </p>
              </div>

              {/* Badge */}
              <span className="text-xs font-semibold text-red-600 bg-red-100 px-3 py-1 rounded-full">
                Expired
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExpiredList;