
import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";

export default function BookingForm({ room, onClose }) {
  const { token } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);

  const [formData, setFormData] = useState({
    room_name: room.name,
    room_type: room.type,
    price: room.price,
    checkin_date: "",
    checkout_date: "",
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    guest_count: 1,
    special_request: "",
  });

  const tr = {
    vi: {
      title: "Đặt phòng lưu trú",
      fullname: "Họ và tên",
      email: "Email",
      phone: "Số điện thoại",
      checkin: "Ngày nhận phòng",
      checkout: "Ngày trả phòng",
      guests: "Số khách",
      request: "Yêu cầu đặc biệt",
      submit: "Đặt phòng ngay",
      success: "Đặt phòng thành công!",
      fail: "Đặt phòng thất bại!",
    },
    en: {
      title: "Room Booking",
      fullname: "Full name",
      email: "Email",
      phone: "Phone number",
      checkin: "Check-in date",
      checkout: "Check-out date",
      guests: "Number of guests",
      request: "Special request",
      submit: "Book now",
      success: "Booking successful!",
      fail: "Booking failed!",
    },
  }[lang];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/room-booking", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(tr.success);
      onClose();
    } catch (err) {
      console.error(err);
      alert(tr.fail);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm mx-auto p-8 bg-white shadow-lg rounded-2xl space-y-5 border border-gray-100"
    >
      <h1 className="text-3xl font-bold text-green-700 text-center mb-6">
        {tr.title}
      </h1>

      <div>
        <label className="block font-semibold mb-1">{tr.fullname}</label>
        <input
          name="customer_name"
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">{tr.email}</label>
        <input
          type="email"
          name="customer_email"
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">{tr.phone}</label>
        <input
          name="customer_phone"
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
      </div>


      <div>
        <label className="block font-semibold mb-1">{tr.checkin}</label>
        <input
          type="date"
          name="checkin_date"
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">{tr.checkout}</label>
        <input
          type="date"
          name="checkout_date"
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">{tr.guests}</label>
        <input
          type="number"
          name="guest_count"
          min="1"
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">{tr.request}</label>
        <textarea
          name="special_request"
          onChange={handleChange}
          rows="4"
          className="w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-green-400 outline-none"
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full bg-green-600 hover:bg-green-700 transition text-white font-bold py-3 rounded-xl shadow-md text-lg"
      >
        {tr.submit}
      </button>
    </form>
  );
}
