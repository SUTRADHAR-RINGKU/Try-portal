import React from "react";
import { useTranslation } from "react-i18next";

/**
 * Place the following images inside public/ :
 * - /play-badge.png   (Google Play badge)
 * - /appstore-badge.png (App Store badge)
 * - /google-icon.png  (round Google logo)
 * - /apple-icon.png   (round Apple logo)
 *
 * Or replace src with your own asset urls.
 */

const DownloadSection = () => {
  const { t } = useTranslation("download");

  return (
    <section className="w-full px-6 py-16">
      <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white">
        {/* LEFT: text + buttons */}
        <div className="p-10 md:p-16 bg-[#EAFBF9] flex flex-col justify-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            {t("title")}
          </h2>

          <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-2xl">
            {t("description")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {/* Left small round logos + badges */}
            <div className="flex items-center gap-3">
              <img
                src="/google-icon.png"
                alt="Google"
                className="w-10 h-10 rounded-full bg-white p-1 shadow"
              />
              <a href={t("playUrl")} className="inline-block">
                <img
                  src="/play-badge.png"
                  alt="Get it on Google Play"
                  className="h-10"
                />
              </a>
            </div>

            <div className="flex items-center gap-3">
              <img
                src="/apple-icon.png"
                alt="Apple"
                className="w-10 h-10 rounded-full bg-white p-1 shadow"
              />
              <a href={t("appstoreUrl")} className="inline-block">
                <img
                  src="/appstore-badge.png"
                  alt="Download on the App Store"
                  className="h-10"
                />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: gradient panel (image area) */}
        <div className="relative bg-gradient-to-br from-teal-400 to-emerald-300 min-h-[320px] flex items-center justify-center">
          {/* Optionally place illustration inside right panel */}
          <div className="w-full h-full object-cover"></div>

          {/* Circular scroll/download badge centered bottom */}
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="w-20 h-20 rounded-full bg-white shadow-2xl flex items-center justify-center relative">
              <div className="text-xs text-gray-600 text-center leading-none">
                <div className="text-[10px] uppercase tracking-wider text-gray-500">
                  Probashi Portal
                </div>
                <div className="mt-1">
                  <svg
                    className="w-6 h-6 text-gray-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 5v14m7-7H5"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadSection;
