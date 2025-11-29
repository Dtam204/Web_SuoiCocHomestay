import { FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../components/LanguageContext";
import logo from "../assets/logo.jpg";

export default function Footer() {
  const { lang } = useContext(LanguageContext);
  const tr = {
    vi: {
      follow: "Theo dõi chúng tôi",
      category: "Danh mục",
      contact: "Liên hệ",
      address: "Địa chỉ",
      hotline: "Hotline",
      email: "Email",
      copyright: "© 2024 Suối Cốc Homestay – Mọi quyền được bảo lưu.",
      links: {
        view: "Cảnh quan",
        news: "Tin tức",
        stay: "Lưu trú",
        food: "Ẩm thực",
        promo: "Ưu đãi",
        rating: "Đánh giá",
        contact: "Liên hệ",
      },
      address_text: "Phúc Tiến – Đại Phúc, Thái Nguyên",
    },

    en: {
      follow: "Follow us",
      category: "Categories",
      contact: "Contact",
      address: "Address",
      hotline: "Hotline",
      email: "Email",
      copyright: "© 2024 Suoi Coc Homestay – All rights reserved.",
      links: {
        view: "Landscape",
        news: "News",
        stay: "Accommodation",
        food: "Cuisine",
        promo: "Promotion",
        rating: "Reviews",
        contact: "Contact",
      },
      address_text: "Phuc Tien – Dai Phuc, Thai Nguyen",
    }
  }[lang];

  return (
    <footer className="bg-gray-900 text-gray-200 pt-12 pb-6 mt-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 px-6">

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div 
            className="h-14 w-14 mb-4 overflow-hidden rounded-full"
            style={{
              clipPath: "circle(50% at 50% 50%)",
              backgroundColor: "#0f172a"
            }}
          >
            <img 
              src={logo} 
              alt="Suối Cốc"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="mb-3">{tr.follow}</p>

          <div className="flex gap-4 text-xl">
            <FaInstagram className="hover:text-pink-400 cursor-pointer transition" />
            <FaFacebook className="hover:text-blue-400 cursor-pointer transition" />
            <FaYoutube className="hover:text-red-500 cursor-pointer transition" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h3 className="font-semibold text-lg mb-4">{tr.category}</h3>

          <ul className="space-y-3">
            <li><a href="/canh-quan" className="hover:text-green-400 transition">{tr.links.view}</a></li>
            <li><a href="/tin-tuc" className="hover:text-green-400 transition">{tr.links.news}</a></li>
            <li><a href="/luu-tru" className="hover:text-green-400 transition">{tr.links.stay}</a></li>
            <li><a href="/am-thuc" className="hover:text-green-400 transition">{tr.links.food}</a></li>
            <li><a href="/uu-dai" className="hover:text-green-400 transition">{tr.links.promo}</a></li>
            <li><a href="/danh-gia" className="hover:text-green-400 transition">{tr.links.rating}</a></li>
            <li><a href="/lien-he" className="hover:text-green-400 transition">{tr.links.contact}</a></li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h3 className="font-semibold text-lg mb-4">{tr.contact}</h3>
          <p>{tr.hotline}: 0365930433</p>
          <p>{tr.email}: anhtamdepzai@suoicoc.vn</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h3 className="font-semibold text-lg mb-4">{tr.address}</h3>
          <p>{tr.address_text}</p>
        </motion.div>

      </div>

      <p className="text-center text-gray-400 text-sm mt-10">
        {tr.copyright}
      </p>
    </footer>
  );
}
