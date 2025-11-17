import React from "react";
import { useTranslation } from "react-i18next";
import { Facebook, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const { t } = useTranslation("footer");

  return (
    <footer className="bg-[#E9F7EE]  pt-10 border-t border-green-200">
      <div className="max-w-7xl mt-20 mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & Sponsor */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img
              src="/probashi-logo.png"
              alt="Probashi Portal"
              className="h-10"
            />
            <h2 className="font-bold text-lg text-green-700">
              প্রবাসী পোর্টাল
            </h2>
          </div>
          <p className="font-semibold text-gray-700 mb-2">{t("sponsored")}:</p>
          <div className="flex items-center gap-3">
            <img src="/eu-logo.png" alt="EU" className="h-8" />
            <img src="/iom-logo.png" alt="IOM" className="h-8" />
          </div>
        </div>

        {/* Links */}
        <div>
          <ul className="space-y-2 text-gray-700 font-medium">
            <li>{t("about")}</li>
            <li>{t("contact")}</li>
            <li>{t("jobs")}</li>
            <li>{t("faq")}</li>
            <li>{t("guidelines")}</li>
            <li>{t("category")}</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <p className="font-semibold text-gray-800 mb-3">{t("social")}</p>
          <div className="flex gap-3 mb-4">
            <a href="#">
              <Facebook className="text-green-700 hover:text-green-900" />
            </a>
            <a href="#">
              <Linkedin className="text-green-700 hover:text-green-900" />
            </a>
            <a href="#">
              <Instagram className="text-green-700 hover:text-green-900" />
            </a>
          </div>
        </div>

        {/* Download Section */}
        <div>
          <p className="font-semibold text-gray-800 mb-3">{t("download")}</p>
          <div className="flex flex-col gap-3 items-start">
            <img
              src="/playstore.png"
              alt="Google Play"
              className="h-10 cursor-pointer"
            />
            <img
              src="/appstore.png"
              alt="App Store"
              className="h-10 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="mt-8 bg-green-600 text-white text-center py-3 text-sm">
        {t("rights")}
      </div>
    </footer>
  );
};

export default Footer;
