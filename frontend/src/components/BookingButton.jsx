
import { useState, useContext } from "react";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";

export default function BookingButton() {
  const [open, setOpen] = useState(false);
  const { token } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);

  const tr = {
    vi: {
      button: "Đặt lịch ngay",
      title: "Đặt lịch tại Suối Cốc Homestay",
      name: "Họ và tên *",
      email: "Email *",
      phone: "Số điện thoại *",
      type: "Loại yêu cầu *",
      arrival: "Ngày dự kiến đến",
      guests: "Số lượng khách",
      message: "Tin nhắn / yêu cầu chi tiết",
      close: "Đóng",
      submit: "Gửi yêu cầu",
      alertLogin: "Bạn cần đăng nhập trước khi đặt lịch!",
      placeholder_name: "Nhập họ tên",
      placeholder_email: "Nhập email",
      placeholder_phone: "Nhập số điện thoại",
      placeholder_guests: "VD: 4 khách",
      placeholder_msg: "Nhập thêm yêu cầu nếu có...",
      type1: "Đặt phòng",
      type2: "Tham quan / trải nghiệm",
      type3: "Đặt tiệc / sự kiện",
    },
    en: {
      button: "Book now",
      title: "Book at Suoi Coc Homestay",
      name: "Full name *",
      email: "Email *",
      phone: "Phone number *",
      type: "Request type *",
      arrival: "Expected arrival date",
      guests: "Number of guests",
      message: "Message / additional request",
      close: "Close",
      submit: "Send request",
      alertLogin: "You must log in before booking!",
      placeholder_name: "Enter full name",
      placeholder_email: "Enter email",
      placeholder_phone: "Enter phone number",
      placeholder_guests: "e.g: 4 guests",
      placeholder_msg: "Additional notes...",
      type1: "Room booking",
      type2: "Tour / Experience",
      type3: "Event / Party booking",
    },
  }[lang];

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Token:", token);

    if (!token) {
      alert(tr.alertLogin);
      return;
    }

    const form = new FormData(e.target);

    const data = {
      fullname: form.get("fullname"),
      email: form.get("email"),
      phone: form.get("phone"),
      request_types: form.getAll("request_types"),
      arrival_date: form.get("arrival_date") || null,
      guests: form.get("guests") || null,
      message: form.get("message") || "",
    };

    try {
      const res = await fetch("http://localhost:5000/api/booking-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Server error:", text);
        throw new Error("Submit failed: " + res.status);
      }

      const result = await res.json();
      alert(result.message || "Success!");
      setOpen(false);

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-pink-600 transition-all flex items-center gap-2 z-50"
      >
        <span className="text-lg">📅</span>
        {tr.button}
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {open && (
        <div className="fixed top-1/2 left-1/2 w-[95%] max-w-xl max-h-[90vh] overflow-y-auto 
                        -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-xl z-[60] p-6 animate-slideUp">

          <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">
            {tr.title}
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>

            <div>
              <label className="font-semibold">{tr.name}</label>
              <input
                required
                name="fullname"
                type="text"
                placeholder={tr.placeholder_name}
                className="w-full border p-2 rounded-md mt-1"
              />
            </div>

            <div>
              <label className="font-semibold">{tr.email}</label>
              <input
                required
                name="email"
                type="email"
                placeholder={tr.placeholder_email}
                className="w-full border p-2 rounded-md mt-1"
              />
            </div>

            <div>
              <label className="font-semibold">{tr.phone}</label>
              <input
                required
                name="phone"
                type="tel"
                placeholder={tr.placeholder_phone}
                className="w-full border p-2 rounded-md mt-1"
              />
            </div>

           
            <div>
              <label className="font-semibold">{tr.type}</label>
              <div className="mt-2 space-y-2 border rounded-md p-3">
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="request_types" value={tr.type1} />
                  <span>{tr.type1}</span>
                </label>

                <label className="flex items-center gap-2">
                  <input type="checkbox" name="request_types" value={tr.type2} />
                  <span>{tr.type2}</span>
                </label>

                <label className="flex items-center gap-2">
                  <input type="checkbox" name="request_types" value={tr.type3} />
                  <span>{tr.type3}</span>
                </label>
              </div>
            </div>

          
            <div>
              <label className="font-semibold">{tr.arrival}</label>
              <input type="date" name="arrival_date" className="w-full border p-2 rounded-md mt-1" />
            </div>

         
            <div>
              <label className="font-semibold">{tr.guests}</label>
              <input
                type="number"
                name="guests"
                placeholder={tr.placeholder_guests}
                className="w-full border p-2 rounded-md mt-1"
              />
            </div>

          
            <div>
              <label className="font-semibold">{tr.message}</label>
              <textarea
                name="message"
                placeholder={tr.placeholder_msg}
                className="w-full border p-2 rounded-md mt-1 h-24"
              ></textarea>
            </div>

       
            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
              >
                {tr.close}
              </button>

              <button
                type="submit"
                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                {tr.submit}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
