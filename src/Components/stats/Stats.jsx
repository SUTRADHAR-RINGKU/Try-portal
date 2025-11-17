import React from "react";

const stats = [
  { value: "8,632", label: "Complaints Submitted" },
  { value: "7,563", label: "Complaints Resolved" },
  { value: "2,63,564+", label: "Total Migrants" },
  { value: "10+", label: "Partner Organizations" },
];

const StatsSection = () => {
  return (
    <section className="w-full flex justify-center sm:-mt-32 -mt-16 py-12 px-4 relative z-20">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.15)] flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-0 py-10 px-6 sm:px-10">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-center flex-1 ${
              index !== stats.length - 1 ? "sm:border-r sm:border-gray-200" : ""
            }`}
          >
            <h2 className="text-[#2E7D32] text-3xl sm:text-4xl font-semibold mb-2">
              {item.value}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base text-center">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
