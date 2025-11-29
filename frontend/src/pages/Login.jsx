

import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);


  const tr = {
    vi: {
      title: "Đăng nhập",
      email: "Email",
      password: "Mật khẩu",
      login_btn: "Đăng nhập",
      forgot: "Quên mật khẩu?",
      no_account: "Chưa có tài khoản?",
      signup: "Đăng ký",
      fail: "Đăng nhập thất bại!",
    },
    en: {
      title: "Login",
      email: "Email",
      password: "Password",
      login_btn: "Sign in",
      forgot: "Forgot password?",
      no_account: "Don't have an account?",
      signup: "Sign up",
      fail: "Login failed!",
    }
  }[lang];

  const handleEmailLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pass }),
      });

      const data = await res.json();

      if (res.ok) {
        login(data.user, data.token); 
        navigate("/"); 
      } else {
        alert(data.message || tr.fail);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form 
        onSubmit={handleEmailLogin} 
        className="bg-white p-8 rounded-xl shadow w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          {tr.title}
        </h2>

        <input
          type="email"
          placeholder={tr.email}
          className="w-full mb-3 p-3 border rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder={tr.password}
          className="w-full mb-4 p-3 border rounded"
          onChange={(e) => setPass(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded">
          {tr.login_btn}
        </button>

        <div className="text-center mt-4 text-sm">
          <Link to="/forgot-password" className="text-blue-500 hover:underline">
            {tr.forgot}
          </Link>
        </div>

        <p className="text-center mt-4 text-sm">
          {tr.no_account}{" "}
          <Link to="/signup" className="text-blue-600">
            {tr.signup}
          </Link>
        </p>
      </form>
    </div>
  );
}
