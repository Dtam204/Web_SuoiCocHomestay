
import React, { useEffect, useState, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";
import FloatingButton from "../components/FloatingButton";
import Footer from "../components/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  MessageCircle,
} from "lucide-react";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";

export default function ContactPage() {
  const { user } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);

  const tr = {
    vi: {
      title: "Liên Hệ Suối Cốc Homestay",
      subtitle:
        "Kết nối – Đặt chỗ – Trải nghiệm thiên nhiên. Chúng tôi luôn sẵn sàng chào đón bạn!",

      
      contactInfo: "Thông tin liên hệ",
      address: "Xóm Phúc Tiến, xã Phúc Trìu, TP. Thái Nguyên",
      phone: "Số điện thoại",
      email: "Email",
      socials: "Mạng xã hội",

      
      formTitle: "Gửi tin nhắn cho chúng tôi",
      name: "Tên của bạn",
      msgPlaceholder: "Nội dung tin nhắn…",
      sendBtn: "Gửi liên hệ",
      sending: "Đang gửi...",
      success: "Cảm ơn bạn! Liên hệ của bạn đã được gửi.",
      fail: "Không thể kết nối đến máy chủ.",

      
      mapTitle: "Bản đồ & Hướng dẫn đường đi",
    },

    en: {
      title: "Contact Suoi Coc Homestay",
      subtitle:
        "Connect – Book – Experience nature. We are always ready to welcome you!",

      contactInfo: "Contact Information",
      address: "Phuc Tien Hamlet, Phuc Triu Commune, Thai Nguyen City",
      phone: "Phone",
      email: "Email",
      socials: "Social Media",

      formTitle: "Send us a message",
      name: "Your name",
      msgPlaceholder: "Your message…",
      sendBtn: "Send message",
      sending: "Sending...",
      success: "Thank you! Your contact has been submitted.",
      fail: "Unable to connect to server.",

      mapTitle: "Map & Directions",
    },
  }[lang];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await axios.post("http://localhost:5000/api/contacts", {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        userId: user ? user.id : null,
      });

      if (res.data?.success) {
        setSuccessMsg(tr.success);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setErrorMsg(tr.fail);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(tr.fail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-gray-50 text-gray-800 py-24 px-4">
      <div className="max-w-6xl mx-auto">
       
        <h2
          className="text-4xl font-bold text-center mb-4"
          data-aos="fade-down"
        >
          {tr.title}
        </h2>
        <p className="text-center text-gray-600 mb-12" data-aos="fade-up">
          {tr.subtitle}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          <div
            className="space-y-6 bg-white p-8 rounded-2xl shadow-lg border"
            data-aos="fade-right"
          >
            <h3 className="text-2xl font-semibold mb-4">
              {tr.contactInfo}
            </h3>

            <div className="flex items-start gap-3">
              <MapPin className="text-green-600 mt-1" />
              <p>{tr.address}</p>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="text-green-600 mt-1" />
              <p>0123 456 789</p>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="text-green-600 mt-1" />
              <p>suoi.coc.homestay@gmail.com</p>
            </div>

            <h4 className="font-semibold mt-6 text-lg">{tr.socials}</h4>
            <div className="flex gap-4 text-green-600">
              <a href="#" className="hover:scale-110 transition">
                <Facebook size={28} />
              </a>
              <a href="#" className="hover:scale-110 transition">
                <Instagram size={28} />
              </a>
              <a href="#" className="hover:scale-110 transition">
                <MessageCircle size={28} />
              </a>
            </div>
          </div>


          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-xl border space-y-4"
            data-aos="fade-left"
          >
            <h3 className="text-2xl font-semibold mb-4">
              {tr.formTitle}
            </h3>

            <input
              type="text"
              name="name"
              placeholder={tr.name}
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder={tr.email}
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
            />

            <textarea
              rows="4"
              name="message"
              placeholder={tr.msgPlaceholder}
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
            ></textarea>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-xl shadow-lg hover:bg-green-700 hover:shadow-2xl transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? tr.sending : tr.sendBtn}
            </button>

            {successMsg && (
              <p className="text-green-600 font-medium pt-2">
                {successMsg}
              </p>
            )}
            {errorMsg && (
              <p className="text-red-500 font-medium pt-2">
                {errorMsg}
              </p>
            )}
          </form>
        </div>


        <h3
          className="text-2xl font-semibold mt-16 mb-6 text-center"
          data-aos="fade-up"
        >
          {tr.mapTitle}
        </h3>

        <div
          className="rounded-2xl overflow-hidden shadow-xl"
          data-aos="zoom-in"
        >
          <iframe
            title="suoi-coc-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.8403016403104!2d105.735263!3d21.553098900000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134dfdc6f10e8a3%3A0xe1247e1ca89eda1!2zU3Xhu5FpIEPhu5FjIEhvbWVzdGF5!5e0!3m2!1svi!2s!4v1763478947014!5m2!1svi!2s"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      <FloatingButton />
      <Footer />
    </section>
  );
}
