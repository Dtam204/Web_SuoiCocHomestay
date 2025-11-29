
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { LanguageContext } from "./LanguageContext";
import logo from "../assets/logo.jpg";
import covn from "../assets/covn.png";
import coenglish from "../assets/coenglish.png";
import { User } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { lang, changeLang, t } = useContext(LanguageContext);

  const [showLang, setShowLang] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 shadow-md backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center">
        <div className="flex items-center flex-none w-[160px]">
          <Link to="/">
            <img src={logo} className="h-12 object-contain" />
          </Link>
        </div>

        <ul className="flex-1 flex justify-center gap-8 font-semibold text-black whitespace-nowrap">
          <li><Link className="hover:text-green-500" to="/">{t("nav.intro")}</Link></li>
          <li><Link className="hover:text-green-500" to="/canh-quan">{t("nav.landscape")}</Link></li>
          <li><Link className="hover:text-green-500" to="/tin-tuc">{t("nav.news")}</Link></li>
          <li><Link className="hover:text-green-500" to="/luu-tru">{t("nav.stay")}</Link></li>
          <li><Link className="hover:text-green-500" to="/am-thuc">{t("nav.food")}</Link></li>
          <li><Link className="hover:text-green-500" to="/uu-dai">{t("nav.deal")}</Link></li>
          <li><Link className="hover:text-green-500" to="/danh-gia">{t("nav.review")}</Link></li>
          <li><Link className="hover:text-green-500" to="/lien-he">{t("nav.contact")}</Link></li>
        </ul>

        
        <div className="flex items-center gap-4 flex-none w-[140px] justify-end relative">
        
          <div className="relative">
            <button
              onClick={() => setShowLang(!showLang)}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center overflow-hidden"
            >
              <img
                src={lang === "vi" ? covn : coenglish}
                className="w-full h-full object-cover"
              />
            </button>

            {showLang && (
              <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-md border text-sm w-32">
                <button
                  onClick={() => {
                    changeLang("vi");
                    setShowLang(false);
                  }}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 w-full"
                >
                  <img src={covn} className="w-5 h-5 rounded-full" />
                  Tiếng Việt
                </button>
                <button
                  onClick={() => {
                    changeLang("en");
                    setShowLang(false);
                  }}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 w-full"
                >
                  <img src={coenglish} className="w-5 h-5 rounded-full" />
                  English
                </button>
              </div>
            )}
          </div>

        
          {!user && (
            <Link
              to="/login"
              className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-100"
            >
              <User size={20} />
            </Link>
          )}

          {user && (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-10 h-10 rounded-full overflow-hidden border border-gray-400"
              >
                <img
                  src={user.avatar || "https://i.pravatar.cc/150"}
                  className="w-full h-full object-cover"
                />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg border rounded-md text-sm overflow-hidden">
                  
                  <div className="p-3 border-b font-semibold bg-gray-50">
                    {user.name || "Người dùng"}
                  </div>

                
                  <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">
                    {t("user.profile")}
                  </Link>

                  <Link to="/my-booking" className="block px-4 py-2 hover:bg-gray-100">
                    {t("user.myBooking")}
                  </Link>

                  
                  {user.role === "admin" && (
                    <>
                      <div className="px-4 py-2 text-xs text-gray-500 border-t bg-gray-50">
                        {t("admin.sectionTitle")}
                      </div>

                      <Link
                        to="/admin/bookings"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        {t("admin.bookings")}
                      </Link>

                      <Link
                        to="/admin/rooms"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        {t("admin.rooms")}
                      </Link>

                      <Link
                        to="/admin/foods"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        {t("admin.foods")}
                      </Link>

                      <Link
                        to="/admin/feedbacks"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        {t("admin.feedbacks")}
                      </Link>

                      <Link
                        to="/admin/contacts"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        {t("admin.contacts")}
                      </Link>
                    </>
                  )}

                  
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500 border-t"
                  >
                    {t("user.logout")}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
