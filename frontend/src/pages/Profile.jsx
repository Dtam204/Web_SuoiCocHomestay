import { useContext } from "react";
import { LanguageContext } from "../components/LanguageContext";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const { lang } = useContext(LanguageContext);

  const tr = {
    vi: {
      title: "Thông tin tài khoản",
      email: "Email",
      name: "Họ tên",
      notUpdated: "Chưa cập nhật",
      logout: "Đăng xuất",
      noUser: "Không có dữ liệu người dùng."
    },
    en: {
      title: "Account Information",
      email: "Email",
      name: "Full Name",
      notUpdated: "Not updated",
      logout: "Log out",
      noUser: "No user data found."
    }
  }[lang];

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded-xl">
      <h1 className="text-2xl font-bold mb-4">{tr.title}</h1>

      {user ? (
        <div className="space-y-3">
          <p>
            <strong>{tr.email}:</strong> {user.email}
          </p>

          <p>
            <strong>{tr.name}:</strong> {user.name || tr.notUpdated}
          </p>

          <button
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
            onClick={() => {
              localStorage.removeItem("user");
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            {tr.logout}
          </button>
        </div>
      ) : (
        <p>{tr.noUser}</p>
      )}
    </div>
  );
}
