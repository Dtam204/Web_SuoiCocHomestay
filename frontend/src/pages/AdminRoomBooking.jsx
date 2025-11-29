import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";
import { adminTranslations } from "../translations/adminTranslations";

export default function AdminRoomBooking() {
  const { token } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);
  const tr = adminTranslations[lang].room;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/room-booking/all", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) return setLoading(false);
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error("Load error:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm(tr.table.confirm_delete)) return;

    try {
      await fetch(`http://localhost:5000/api/room-booking/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      setBookings((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      alert("Error deleting booking");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4 text-green-700">{tr.page_title}</h1>

      {loading ? (
        <p>{tr.loading}</p>
      ) : bookings.length === 0 ? (
        <p>{tr.no_data}</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md border">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-green-600 text-white">
                <th className="p-3">{tr.table.name}</th>
                <th className="p-3">{tr.table.email}</th>
                <th className="p-3">{tr.table.phone}</th>
                <th className="p-3">{tr.table.room_name}</th>
                <th className="p-3">{tr.table.room_type}</th>
                <th className="p-3">{tr.table.price}</th>
                <th className="p-3">{tr.table.checkin}</th>
                <th className="p-3">{tr.table.checkout}</th>
                <th className="p-3">{tr.table.guests}</th>
                <th className="p-3">{tr.table.request}</th>
                <th className="p-3">{tr.table.status}</th>
                <th className="p-3">{tr.table.created}</th>
                <th className="p-3 text-right">{tr.table.action}</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{b.customer_name}</td>
                  <td className="p-3">{b.customer_email}</td>
                  <td className="p-3">{b.customer_phone}</td>
                  <td className="p-3">{b.room_name}</td>
                  <td className="p-3">{b.room_type}</td>
                  <td className="p-3">{b.price?.toLocaleString() || "---"}</td>
                  <td className="p-3">{b.checkin_date?.slice(0, 10)}</td>
                  <td className="p-3">{b.checkout_date?.slice(0, 10)}</td>
                  <td className="p-3">{b.guest_count}</td>
                  <td className="p-3">{b.special_request || "---"}</td>
                  <td className="p-3">{b.status}</td>
                  <td className="p-3">{b.created_at?.slice(0, 10)}</td>

                  <td className="p-3 text-right">
                    <button
                      onClick={() => deleteBooking(b.id)}
                      className="px-3 py-1 text-red-600 border border-red-300 rounded-lg"
                    >
                      {tr.table.delete}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}
