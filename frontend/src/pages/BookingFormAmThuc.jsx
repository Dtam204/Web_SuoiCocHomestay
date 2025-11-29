
import React, { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";

export default function BookingFormAmThuc({ onClose }) {
  const { token } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [menus, setMenus] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");


  const menuOptions = lang === "vi"
    ? [
        "🍴 Mẹt Đồng Quê",
        "🔥 Tự Nướng BBQ",
        "💧 Lẩu & Nướng",
        "🦆 Vịt đủ món",
        "💖 Combo Tình Yêu",
        "💧 Lẩu Thập Cẩm",
        "🍲 Lẩu Cháo Chim",
        "🍗 Lẩu Gà Hoàng Sâm Dưỡng Sinh",
      ]
    : [
        "🍴 Countryside Platter",
        "🔥 BBQ Grill",
        "💧 Hotpot & Grill",
        "🦆 Duck Menu",
        "💖 Love Combo",
        "💧 Mixed Hotpot",
        "🍲 Pigeon Congee Hotpot",
        "🍗 Herbal Black Chicken Hotpot",
      ];


  const tr = {
    vi: {
      title: "Đặt món",
      name: "Tên người đặt",
      phone: "Số điện thoại",
      choose: "Chọn món",
      quantity: "Số lượng người ăn",
      note: "Chú ý",
      cancel: "Hủy",
      submit: "Đặt ngay",
      alertChoose: "Vui lòng chọn ít nhất 1 món",
      success: "Đặt món thành công!",
      fail: "Đặt món thất bại!",
    },
    en: {
      title: "Order Food",
      name: "Customer name",
      phone: "Phone number",
      choose: "Select menu",
      quantity: "Number of diners",
      note: "Note",
      cancel: "Cancel",
      submit: "Order now",
      alertChoose: "Please select at least 1 menu",
      success: "Order submitted successfully!",
      fail: "Order failed!",
    },
  }[lang];

  const handleMenuChange = (menu) => {
    if (menus.includes(menu)) {
      setMenus(menus.filter((m) => m !== menu));
    } else {
      setMenus([...menus, menu]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (menus.length === 0) {
      alert(tr.alertChoose);
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/foods",
        { name, phone, menus, quantity, note },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(tr.success);
      setName("");
      setPhone("");
      setMenus([]);
      setQuantity(1);
      setNote("");
      onClose();
    } catch (err) {
      console.error("Lỗi đặt món:", err.response?.data || err.message);
      alert(tr.fail);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl w-96 shadow-lg max-h-[90vh] overflow-auto"
      >
        <h2 className="text-xl font-bold mb-4">{tr.title}</h2>

        <label className="block mb-2">{tr.name}</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border px-3 py-2 rounded mb-4"
        />

        <label className="block mb-2">{tr.phone}</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full border px-3 py-2 rounded mb-4"
        />

        <label className="block mb-2">{tr.choose}</label>
        <div className="mb-4 flex flex-col gap-1">
          {menuOptions.map((menu) => (
            <label key={menu} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={menus.includes(menu)}
                onChange={() => handleMenuChange(menu)}
              />
              {menu}
            </label>
          ))}
        </div>

        <label className="block mb-2">{tr.quantity}</label>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
          className="w-full border px-3 py-2 rounded mb-4"
        />

        <label className="block mb-2">{tr.note}</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full border px-3 py-2 rounded mb-4"
        />

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
          >
            {tr.cancel}
          </button>

          <button
            type="submit"
            className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
          >
            {tr.submit}
          </button>
        </div>
      </form>
    </div>
  );
}
