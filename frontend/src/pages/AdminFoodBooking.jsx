import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";
import { adminTranslations } from "../translations/adminTranslations";

export default function AdminFoodBooking() {
  const { token } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);
  const tr = adminTranslations[lang].food;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/foods/all", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrders(await res.json());
    } catch (err) {
      console.error("Load error:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm(tr.table.confirm_delete)) return;

    try {
      await fetch(`http://localhost:5000/api/foods/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch (err) {
      alert("Delete failed!");
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{tr.page_title}</h1>

      {loading ? (
        <p>{tr.loading}</p>
      ) : orders.length === 0 ? (
        <p>{tr.no_data}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border text-left">
            <thead>
              <tr className="bg-green-600 text-white">
                <th className="p-3">{tr.table.name}</th>
                <th className="p-3">{tr.table.phone}</th>
                <th className="p-3">{tr.table.menus}</th>
                <th className="p-3">{tr.table.quantity}</th>
                <th className="p-3">{tr.table.note}</th>
                <th className="p-3">{tr.table.status}</th>
                <th className="p-3">{tr.table.created}</th>
                <th className="p-3 text-right">{tr.table.action}</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b">
                  <td className="p-3">{o.name}</td>
                  <td className="p-3">{o.phone}</td>
                  <td className="p-3">{JSON.parse(o.menus).join(", ")}</td>
                  <td className="p-3">{o.quantity}</td>
                  <td className="p-3">{o.note || "---"}</td>
                  <td className="p-3">{o.status}</td>
                  <td className="p-3">{o.created_at?.slice(0, 10)}</td>

                  <td className="p-3 text-right">
                    <button
                      onClick={() => deleteOrder(o.id)}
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
