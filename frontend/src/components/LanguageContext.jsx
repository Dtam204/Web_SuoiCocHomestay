
import { createContext, useState, useEffect } from "react";

export const LanguageContext = createContext();

const translations = {
  vi: {
    "nav.intro": "Giới thiệu",
    "nav.landscape": "Cảnh quan",
    "nav.news": "Tin tức",
    "nav.stay": "Lưu trú",
    "nav.food": "Ẩm thực",
    "nav.deal": "Ưu đãi",
    "nav.review": "Đánh giá",
    "nav.contact": "Liên hệ",

    "user.profile": "Hồ sơ",
    "user.myBooking": "Đơn đã đặt của tôi",
    "user.logout": "Đăng xuất",

    "admin.sectionTitle": "Quản trị",
    "admin.bookings": "Quản lý đặt lịch",
    "admin.rooms": "Quản lý phòng",
    "admin.foods": "Quản lý món ăn",
    "admin.feedbacks": "Quản lý feedback",
    "admin.contacts": "Quản lý liên hệ",

  },
  

  en: {
    
    "nav.intro": "About",
    "nav.landscape": "Landscape",
    "nav.news": "News",
    "nav.stay": "Stay",
    "nav.food": "Cuisine",
    "nav.deal": "Offers",
    "nav.review": "Reviews",
    "nav.contact": "Contact",

    
    "user.profile": "Profile",
    "user.myBooking": "My bookings",
    "user.logout": "Logout",

    
    "admin.sectionTitle": "Admin",
    "admin.bookings": "Manage bookings",
    "admin.rooms": "Manage rooms",
    "admin.foods": "Manage foods",
    "admin.feedbacks": "Manage feedbacks",
    "admin.contacts": "Manage contacts",

  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("vi");

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "vi" || saved === "en") {
      setLang(saved);
    }
  }, []);

  const changeLang = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem("lang", nextLang);
  };

  const t = (key) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
