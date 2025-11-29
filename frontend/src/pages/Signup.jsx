import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LanguageContext } from "../components/LanguageContext";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const { lang } = useContext(LanguageContext);


  const tr = {
    vi: {
      title: "Đăng ký",
      username: "Tên đăng nhập",
      email: "Email",
      password: "Mật khẩu",
      button: "Tạo tài khoản",
      have_account: "Đã có tài khoản?",
      login: "Đăng nhập",
      success: "Đăng ký thành công!",
      fail: "Đăng ký thất bại!"
    },
    en: {
      title: "Sign Up",
      username: "Username",
      email: "Email",
      password: "Password",
      button: "Create Account",
      have_account: "Already have an account?",
      login: "Login",
      success: "Registration successful!",
      fail: "Registration failed!"
    }
  }[lang];

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pass, username })
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message || tr.success);
        navigate("/login");
      } else {
        alert(data.message || tr.fail);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSignup} className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">{tr.title}</h2>

        <input
          type="text"
          placeholder={tr.username}
          className="w-full p-3 border rounded mb-3"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="email"
          placeholder={tr.email}
          className="w-full p-3 border rounded mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder={tr.password}
          className="w-full p-3 border rounded mb-4"
          onChange={(e) => setPass(e.target.value)}
        />

        <button className="w-full bg-green-600 text-white p-3 rounded">
          {tr.button}
        </button>

        <p className="mt-4 text-center text-sm">
          {tr.have_account}{" "}
          <Link to="/login" className="text-blue-600">
            {tr.login}
          </Link>
        </p>
      </form>
    </div>
  );
}
