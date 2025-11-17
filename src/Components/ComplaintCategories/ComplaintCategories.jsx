import React from "react";
import { useTranslation } from "react-i18next";
import {
  Briefcase,
  AlertTriangle,
  UserX,
  HeartPulse,
  Plane,
  Scale,
  Home,
  PhoneCall,
  BookOpen,
} from "lucide-react";

const categories = [
  {
    icon: <Briefcase className="text-green-600 w-9 h-9" />,
    key: "recruitment",
    bg: "bg-blue-50",
  },
  {
    icon: <AlertTriangle className="text-purple-600 w-9 h-9" />,
    key: "exploitation",
    bg: "bg-purple-50",
  },
  {
    icon: <UserX className="text-pink-600 w-9 h-9" />,
    key: "employment",
    bg: "bg-pink-50",
  },
  {
    icon: <HeartPulse className="text-teal-600 w-9 h-9" />,
    key: "health",
    bg: "bg-teal-50",
  },
  {
    icon: <Plane className="text-orange-600 w-9 h-9" />,
    key: "repatriation",
    bg: "bg-orange-50",
  },
  {
    icon: <Scale className="text-yellow-600 w-9 h-9" />,
    key: "legal",
    bg: "bg-yellow-50",
  },
  {
    icon: <Home className="text-cyan-600 w-9 h-9" />,
    key: "rehabilitation",
    bg: "bg-cyan-50",
  },
  {
    icon: <PhoneCall className="text-red-600 w-9 h-9" />,
    key: "emergency",
    bg: "bg-red-50",
  },
  {
    icon: <BookOpen className="text-indigo-600 w-9 h-9" />,
    key: "enquiries",
    bg: "bg-indigo-50",
  },
];

const ComplaintCategories = () => {
  const { t } = useTranslation("categories");

  return (
    <section className="py-16 bg-gray-50 -mt-30">
      <div className="max-w-7xl mt-10 mx-auto px-6">
        <h2 className="text-3xl font-bold text-green-700 text-start mb-10">
          {t("sectionTitle")}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.key}
              className={`${cat.bg} rounded-2xl p-6 shadow-sm hover:shadow-lg transform hover:scale-[1.03] transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-4">
                {cat.icon}
                <h3 className="text-lg font-semibold text-gray-800">
                  {t(`${cat.key}.title`)}
                </h3>
              </div>

              <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                {t(`${cat.key}.points`, { returnObjects: true }).map(
                  (point, i) => (
                    <li key={i}>{point}</li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComplaintCategories;
