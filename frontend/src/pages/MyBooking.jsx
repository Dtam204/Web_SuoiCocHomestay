import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { LanguageContext } from "../components/LanguageContext";

export default function MyBooking() {
  const [roomBookings, setRoomBookings] = useState([]);
  const [foodBookings, setFoodBookings] = useState([]);
  const { lang } = useContext(LanguageContext);

  const tr = {
    vi: {
      title_room: "Đơn đặt phòng của tôi",
      no_room: "Bạn chưa có đơn đặt phòng nào.",
      title_food: "Đơn đặt món ăn của tôi",
      no_food: "Bạn chưa có đơn đặt món ăn nào.",
      room_name: "Tên phòng",
      checkin: "Ngày nhận",
      checkout: "Ngày trả",
      guests: "Số khách",
      status: "Trạng thái",
      action: "Hành động",
      menu_name: "Tên thực đơn / Món ăn",
      quantity: "Số lượng",
      order_date: "Ngày đặt",
      cancel: "Hủy",
      confirm_cancel_room: "Bạn chắc chắn muốn hủy phòng?",
      confirm_cancel_food: "Bạn chắc chắn muốn hủy món ăn?",
      cancel_room_success: "Hủy phòng thành công!",
      cancel_food_success: "Hủy món ăn thành công!",
      load_error: "Lỗi tải dữ liệu: ",
    },
    en: {
      title_room: "My Room Bookings",
      no_room: "You have no room bookings.",
      title_food: "My Food Orders",
      no_food: "You have no food orders.",
      room_name: "Room Name",
      checkin: "Check-in Date",
      checkout: "Check-out Date",
      guests: "Guests",
      status: "Status",
      action: "Actions",
      menu_name: "Menu / Dishes",
      quantity: "Quantity",
      order_date: "Order Date",
      cancel: "Cancel",
      confirm_cancel_room: "Are you sure you want to cancel this room?",
      confirm_cancel_food: "Are you sure you want to cancel this food order?",
      cancel_room_success: "Room booking cancelled successfully!",
      cancel_food_success: "Food order cancelled successfully!",
      load_error: "Failed to load data: ",
    },
  }[lang];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const token = localStorage.getItem("token");

      const [roomRes, foodRes] = await Promise.all([
        axios.get("http://localhost:5000/api/room-booking/my", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("http://localhost:5000/api/foods/my", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setRoomBookings(roomRes.data);
      setFoodBookings(foodRes.data);
    } catch (err) {
      alert(tr.load_error + (err.response?.data?.message || err.message));
    }
  };

  const cancelRoomBooking = async (id) => {
    if (!window.confirm(tr.confirm_cancel_room)) return;
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/room-booking/cancel/${id}`,
        null,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(tr.cancel_room_success);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const cancelFoodBooking = async (id) => {
    if (!window.confirm(tr.confirm_cancel_food)) return;
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/foods/cancel/${id}`,
        null,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(tr.cancel_food_success);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white shadow rounded-xl space-y-12">
      <div>
        <h1 className="text-2xl font-bold mb-4">{tr.title_room}</h1>

        {roomBookings.length === 0 ? (
          <p>{tr.no_room}</p>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-green-100 text-left">
                <th className="border px-3 py-2">{tr.room_name}</th>
                <th className="border px-3 py-2">{tr.checkin}</th>
                <th className="border px-3 py-2">{tr.checkout}</th>
                <th className="border px-3 py-2">{tr.guests}</th>
                <th className="border px-3 py-2">{tr.status}</th>
                <th className="border px-3 py-2">{tr.action}</th>
              </tr>
            </thead>
            <tbody>
              {roomBookings.map((b) => (
                <tr key={b.id} className="even:bg-gray-50">
                  <td className="border px-3 py-2">{b.room_name}</td>
                  <td className="border px-3 py-2">{b.checkin_date?.slice(0, 10)}</td>
                  <td className="border px-3 py-2">{b.checkout_date?.slice(0, 10)}</td>
                  <td className="border px-3 py-2">{b.guest_count}</td>
                  <td className="border px-3 py-2">
                    <span
                      className={
                        b.status === "pending"
                          ? "text-yellow-600"
                          : b.status === "confirmed"
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="border px-3 py-2">
                    {b.status !== "cancelled" && (
                      <button
                        onClick={() => cancelRoomBooking(b.id)}
                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      >
                        {tr.cancel}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div>
        <h1 className="text-2xl font-bold mb-4">{tr.title_food}</h1>

        {foodBookings.length === 0 ? (
          <p>{tr.no_food}</p>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-yellow-100 text-left">
                <th className="border px-3 py-2">{tr.menu_name}</th>
                <th className="border px-3 py-2">{tr.quantity}</th>
                <th className="border px-3 py-2">{tr.order_date}</th>
                <th className="border px-3 py-2">{tr.status}</th>
                <th className="border px-3 py-2">{tr.action}</th>
              </tr>
            </thead>
            <tbody>
              {foodBookings.map((f) => {
                let menuItems = [];
                try {
                  menuItems = JSON.parse(f.menus);
                } catch {}

                return (
                  <tr key={f.id} className="even:bg-gray-50">
                    <td className="border px-3 py-2">
                      {f.name && <strong>{f.name}</strong>}
                      <ul className="list-disc ml-5">
                        {menuItems.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="border px-3 py-2">{f.quantity}</td>
                    <td className="border px-3 py-2">
                      {f.created_at?.slice(0, 10)}
                    </td>
                    <td className="border px-3 py-2">
                      <span
                        className={
                          f.status === "pending"
                            ? "text-yellow-600"
                            : f.status === "confirmed"
                            ? "text-green-600"
                            : "text-red-600"
                        }
                      >
                        {f.status}
                      </span>
                    </td>
                    <td className="border px-3 py-2">
                      {f.status !== "cancelled" && (
                        <button
                          onClick={() => cancelFoodBooking(f.id)}
                          className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                        >
                          {tr.cancel}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
