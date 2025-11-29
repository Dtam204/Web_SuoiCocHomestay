import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../components/AuthContext";

export default function Admin() {
  const { token, logout } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const res = await fetch("http://localhost:5000/admin/bookings", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setBookings(data);
      else alert(data.message);
    };

    fetchBookings();
  }, [token]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Trang Admin - Danh sách Booking</h1>
      <button
        onClick={logout}
        className="mb-4 px-4 py-2 bg-red-600 text-white rounded"
      >
        Đăng xuất
      </button>

      {bookings.length === 0 ? (
        <p>Chưa có booking nào</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Họ tên</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">SĐT</th>
              <th className="border p-2">Loại yêu cầu</th>
              <th className="border p-2">Ngày đến</th>
              <th className="border p-2">Khách</th>
              <th className="border p-2">Tin nhắn</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td className="border p-2">{b.fullname}</td>
                <td className="border p-2">{b.email}</td>
                <td className="border p-2">{b.phone}</td>
                <td className="border p-2">{b.request_types.join(", ")}</td>
                <td className="border p-2">{b.arrival_date || "-"}</td>
                <td className="border p-2">{b.guests || "-"}</td>
                <td className="border p-2">{b.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
