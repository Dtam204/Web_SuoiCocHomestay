import { useState } from "react";

import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await resetPassword(email);
      alert("Đã gửi email đặt lại mật khẩu!");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleReset} className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Quên mật khẩu</h2>

        <input
          type="email"
          placeholder="Nhập email"
          className="w-full p-3 border rounded mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded">
          Gửi yêu cầu
        </button>

        <p className="mt-4 text-center text-sm">
          <Link to="/login" className="text-blue-600">Quay lại đăng nhập</Link>
        </p>
      </form>
    </div>
  );
}
