import { useTranslation } from "react-i18next";
import { Play } from "lucide-react";

const Banner = () => {
  const { t } = useTranslation("banner");

  return (
    <section className="relative w-full bg-gradient-to-r from-[#F1FBFD] to-[#FAEFEB] py-20 md:py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        {/* Left Content */}
        <div className="max-w-xl z-10 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
            {t("title")}
          </h1>
          <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed">
            {t("subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition duration-300">
              {t("complaintBtn")}
            </button>
            <button className="border border-white hover:bg-gray-100 bg-white text-gray-700 px-6 py-3 rounded-full font-semibold transition duration-300">
              {t("exploreBtn")}
            </button>
          </div>
        </div>

        {/* Right Content (Play Button) */}
        <div className="relative mt-10 md:mt-0 flex flex-col items-center">
          <div className="w-20 h-20 bg-white shadow-xl rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer">
            <img src="https://i.ibb.co.com/MxrzjZ0r/Group-4.png"className="h-15 w-15" alt="" />
          </div>
          <span className="mt-4 text-sm text-gray-500 font-medium">
            {t("seeHowItWorks")}
          </span>
        </div>
      </div>

      {/* Background Illustration */}
      <div className="absolute bottom-0 left-0 right-0 opacity-40">
        <img
          src="https://i.ibb.co/FbkmQd4n/Group-513338.png"
          alt="city background"
          className="w-full h-auto object-cover pointer-events-none select-none"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default Banner;
