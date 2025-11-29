import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";
import { adminTranslations } from "../translations/adminTranslations";

export default function AdminFeedback() {
  const { token } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);
  const tr = adminTranslations[lang].feedback;

  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/feedbacks", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setFeedbacks(res.data.data || []);
    } catch (err) {
      alert("Load failed");
    } finally {
      setLoading(false);
    }
  };

  const deleteFeedback = async (id) => {
    if (!window.confirm(tr.table.confirm_delete)) return;

    try {
      await axios.delete(`http://localhost:5000/api/feedbacks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setFeedbacks((prev) => prev.filter((fb) => fb.id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-green-700 mb-6">{tr.page_title}</h1>

        <div className="bg-white border rounded-xl shadow-md">
          {loading ? (
            <div className="p-8 text-center">{tr.loading}</div>
          ) : feedbacks.length === 0 ? (
            <div className="p-8 text-center">{tr.no_data}</div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="px-4 py-3">{tr.table.index}</th>
                  <th className="px-4 py-3">{tr.table.name}</th>
                  <th className="px-4 py-3">{tr.table.email}</th>
                  <th className="px-4 py-3">{tr.table.message}</th>
                  <th className="px-4 py-3">{tr.table.time}</th>
                  <th className="px-4 py-3 text-right">{tr.table.action}</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {feedbacks.map((fb, i) => (
                  <tr key={fb.id}>
                    <td className="px-4 py-3">{i + 1}</td>
                    <td className="px-4 py-3">{fb.name}</td>
                    <td className="px-4 py-3">{fb.email}</td>
                    <td className="px-4 py-3">{fb.message}</td>
                    <td className="px-4 py-3">{new Date(fb.created_at).toLocaleString()}</td>

                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => deleteFeedback(fb.id)}
                        className="px-3 py-1 border border-red-300 rounded text-red-600"
                      >
                        {tr.table.delete}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          )}
        </div>
      </div>
    </div>
  );
}
