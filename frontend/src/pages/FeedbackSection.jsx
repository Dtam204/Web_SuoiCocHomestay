
import React, { useEffect, useState, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";
import FloatingButton from "../components/FloatingButton";
import Footer from "../components/Footer";

const fbReviews = [
  {
    name: "Hoàng Nhi",
    avatar: "https://i.imgur.com/6Jp4K2W.jpeg",
    content_vi: "Homestay sạch sẽ, cô chú thân thiện. Không gian yên bình và thư giãn.",
    content_en: "Clean homestay, friendly hosts. Peaceful and relaxing place.",
    link: "https://www.facebook.com/nhi.hoang.1612"
  },
  {
    name: "Thanh Xuân",
    avatar: "https://i.imgur.com/VbqsZv7.jpeg",
    content_vi: "Chuyến đi tuyệt vời! Phòng đẹp, giá tốt, chủ nhiệt tình.",
    content_en: "Amazing trip! Nice rooms, good price, friendly hosts.",
    link: "https://www.facebook.com/xuan.thanh.733076"
  },
  {
    name: "Huyền Cao",
    avatar: "https://i.imgur.com/rXoRWVw.jpeg",
    content_vi: "Không gian thiên nhiên mát mẻ, hợp để chill cuối tuần.",
    content_en: "Cool natural atmosphere, perfect for weekend chill.",
    link: "https://www.facebook.com/huyen.thanh.cao.2025"
  }
];

const images = [
  "https://images.unsplash.com/photo-1604908177522-c57db8c1c30d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1562967916-eb82221dfb33?auto=format&fit=crop&w=800&q=80"
];

export default function ExperienceSection() {
  const { user } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const tr = {
    vi: {
      intro_title: "Trải nghiệm thật – Cảm xúc thật – Niềm vui thật",
      intro_desc: "Suối Cốc Homestay tự hào được nhiều du khách yêu thích và đánh giá cao.",
      review_title: "Đánh giá từ khách hàng",
      view_original: "Xem bài viết gốc →",
      form_title: "Gửi phản hồi của bạn",
      placeholder_name: "Tên của bạn",
      placeholder_email: "Email",
      placeholder_message: "Nhận xét của bạn",
      send: "Gửi phản hồi",
      sending: "Đang gửi...",
      gallery_title: "Hình ảnh & video trải nghiệm",
      success: "Cảm ơn bạn! Phản hồi của bạn đã được gửi.",
      error: "Có lỗi xảy ra, vui lòng thử lại sau.",
      server_error: "Không thể kết nối đến máy chủ."
    },
    en: {
      intro_title: "Real experience – Real emotions – Real joy",
      intro_desc: "Suoi Coc Homestay is proud to receive high ratings from many visitors.",
      review_title: "Customer Reviews",
      view_original: "View original post →",
      form_title: "Send Your Feedback",
      placeholder_name: "Your name",
      placeholder_email: "Email",
      placeholder_message: "Your feedback",
      send: "Submit Feedback",
      sending: "Sending...",
      gallery_title: "Experience Photos & Videos",
      success: "Thank you! Your feedback has been submitted.",
      error: "Something went wrong, please try again.",
      server_error: "Unable to connect to server."
    }
  }[lang];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await axios.post("http://localhost:5000/api/feedbacks", {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        userId: user ? user.id : null,
      });

      if (res.data?.success) {
        setSuccessMsg(tr.success);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setErrorMsg(tr.error);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(tr.server_error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-gray-50 text-gray-800 py-16 px-4">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4" data-aos="fade-down">
          {tr.intro_title}
        </h2>
        <p className="text-center text-gray-600 mb-12" data-aos="fade-up">
          {tr.intro_desc}
        </p>

        <h3 className="text-2xl font-semibold mb-6" data-aos="fade-right">
          {tr.review_title}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {fbReviews.map((review, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
            >
              <div className="flex justify-center">
                <img
                  src={review.avatar}
                  className="w-20 h-20 rounded-full border-4 border-green-500 object-cover"
                />
              </div>

              <h4 className="text-center mt-4 text-lg font-semibold">{review.name}</h4>

              <p className="text-gray-600 text-center mt-2">
                "{lang === 'vi' ? review.content_vi : review.content_en}"
              </p>

              <a
                href={review.link}
                target="_blank"
                className="block text-center text-green-600 mt-4 font-medium hover:underline"
              >
                {tr.view_original}
              </a>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-semibold mb-6" data-aos="fade-left">
          {tr.form_title}
        </h3>

        <div
          data-aos="zoom-in-up"
          className="bg-white/80 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-gray-200"
        >
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>

            <div>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-green-500"
                placeholder={tr.placeholder_name}
              />
            </div>

            <div>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-green-500"
                placeholder={tr.placeholder_email}
              />
            </div>

            <div className="md:col-span-2">
              <textarea
                id="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-green-500"
                placeholder={tr.placeholder_message}
              ></textarea>
            </div>

            <button
              type="submit"
              className="md:col-span-2 w-full py-4 text-white font-semibold rounded-xl bg-gradient-to-r from-green-500 to-green-700 shadow-lg hover:shadow-2xl"
            >
              {loading ? tr.sending : tr.send}
            </button>
          </form>

          {successMsg && <p className="mt-4 text-green-600">{successMsg}</p>}
          {errorMsg && <p className="mt-4 text-red-500">{errorMsg}</p>}
        </div>

        <h3 className="text-2xl font-semibold mb-6 mt-12" data-aos="fade-right">
          {tr.gallery_title}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {images.map((src, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition"
              data-aos="fade-up"
            >
              <img src={src} className="w-full h-48 object-cover" />
            </div>
          ))}
        </div>
      </div>

      <FloatingButton />
      <Footer />
    </section>
  );
}
