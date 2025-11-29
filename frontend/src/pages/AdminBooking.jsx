import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";
import { adminTranslations } from "../translations/adminTranslations";

export default function AdminBooking() {
  const { token } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);
  const tr = adminTranslations[lang].booking;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/booking-requests/all", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error("Error loading booking list:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm(tr.table.confirm_delete)) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/booking-requests/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error(await res.text());

      setBookings((prev) => prev.filter((b) => b.id !== id));
      alert(tr.table.delete_success);
    } catch (err) {
      console.error(err);
      alert(tr.table.delete_fail);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{tr.page_title}</h1>

      {loading ? (
        <p>{tr.loading}</p>
      ) : bookings.length === 0 ? (
        <p>{tr.no_data}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border text-left">
            <thead>
              <tr className="bg-green-600 text-white ">
                <th className="p-3">{tr.table.id}</th>
                <th className="p-3">{tr.table.name}</th>
                <th className="p-3">{tr.table.email}</th>
                <th className="p-3">{tr.table.phone}</th>
                <th className="p-3">{tr.table.type}</th>
                <th className="p-3">{tr.table.date}</th>
                <th className="p-3">{tr.table.guests}</th>
                <th className="p-3">{tr.table.message}</th>
                <th className="p-3">{tr.table.created}</th>
                <th className="p-3 text-right">{tr.table.action}</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{b.id}</td>
                  <td className="p-3">{b.full_name}</td>
                  <td className="p-3">{b.email}</td>
                  <td className="p-3">{b.phone}</td>
                  <td className="p-3">{b.request_type}</td>
                  <td className="p-3">{b.date?.slice(0, 10) || "---"}</td>
                  <td className="p-3">{b.guest_count}</td>
                  <td className="p-3 max-w-[250px]">
                    <span className="line-clamp-3">{b.message}</span>
                  </td>
                  <td className="p-3">{b.created_at?.slice(0, 10)}</td>

                  <td className="p-3 text-right">
                    <button
                      onClick={() => deleteBooking(b.id)}
                      className="px-3 py-1 text-red-600 border border-red-300 rounded-lg hover:bg-red-50"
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
