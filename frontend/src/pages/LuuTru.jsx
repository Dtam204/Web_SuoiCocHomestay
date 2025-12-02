
import React, { useEffect, useState, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import FloatingButton from "../components/FloatingButton";
import Footer from "../components/Footer";
import { AuthContext } from "../components/AuthContext";
import { LanguageContext } from "../components/LanguageContext";
import axios from "axios";
import BookingForm from "./BookingForm";

import { luutruTranslations } from "../translations/stayTranslations";

export default function LuuTru() {
  const { user } = useContext(AuthContext);
  const { lang } = useContext(LanguageContext);
  const tr = luutruTranslations[lang];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookedRooms, setBookedRooms] = useState([]);


  useEffect(() => {
    const loadBookedRooms = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/room-booking/booked-rooms"
        );
        setBookedRooms(res.data);
      } catch (err) {
        console.error("Lỗi load phòng đã đặt:", err);
      }
    };

    loadBookedRooms();
  }, []);

  const roomData = [
    {
      key: "type2",
      type: tr.types.type2,
      capacity: "2 guests",
      price: "500k/night",
      description: tr.desc.type2,
      amenities: [
        tr.amenities.bed,
        tr.amenities.air,
        tr.amenities.wc,
        tr.amenities.closet,
        tr.amenities.towel,
        tr.amenities.water,
        tr.amenities.view,
      ],
      rooms: [
        { name: "Hoa Ly" },
        { name: "Hoa Tuyết" },
        { name: "Hoa Hồng" },
        { name: "Hoa Đào" },
        { name: "Hoa Trà" },
        { name: "Hoa Mộc" },
        { name: "Hoa Mai" },
        { name: "Phúc Tiến" },
        { name: "Phúc Thành" },
        { name: "Phúc Xuân" },
      ],
      img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    },

    {
      key: "type4",
      type: tr.types.type4,
      capacity: "4–6 guests",
      price: "1.200k/night",
      description: tr.desc.type4,
      amenities: [
        tr.amenities.bed,
        tr.amenities.air,
        tr.amenities.wc,
        tr.amenities.closet,
        tr.amenities.towel,
        tr.amenities.water,
        tr.amenities.view,
      ],
      rooms: [{ name: "Phúc Tân" }, { name: "Phúc Trìu" }],
      img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    },

    {
      key: "type6",
      type: tr.types.type6,
      capacity: "6–9 guests",
      price: "1.800k/night",
      description: tr.desc.type6,
      amenities: [
        tr.amenities.bed,
        tr.amenities.air,
        tr.amenities.wc,
        tr.amenities.closet,
        tr.amenities.towel,
        tr.amenities.water,
        tr.amenities.view,
      ],
      rooms: [{ name: "Tân Cương" }],
      img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    },

    {
      key: "house",
      type: tr.types.house,
      capacity: "20–25 guests",
      price: "3.500k/night",
      description: tr.desc.house,
      amenities: [
        tr.amenities.bed,
        tr.amenities.air,
        tr.amenities.wc,
        tr.amenities.closet,
        tr.amenities.towel,
        tr.amenities.water,
        tr.amenities.view,
      ],
      rooms: [{ name: "Thái Nguyên" }],
      img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    },

    {
      key: "camp",
      type: tr.types.camp,
      capacity: "2–4 guests / tent",
      price: "300k/night",
      description: tr.desc.camp,
      amenities: [
        tr.amenities.bed,
        tr.amenities.blanket,
        tr.amenities.towel,
        tr.amenities.view,
      ],
      rooms: [
        { name: "Lều 1" },
        { name: "Lều 2" },
        { name: "Lều 3" },
        { name: "Lều 4" },
        { name: "Lều 5" },
        { name: "Lều 6" },
      ],
      img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    },
  ];

  return (
    <div className="w-full bg-green-50 text-gray-700 px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-green-700 text-center mb-12">
        {tr.page_title}
      </h1>

      {roomData.map((roomType, idx) => (
        <section key={idx} className="mb-16">
          <h2 className="text-3xl font-bold mb-6">{roomType.type}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomType.rooms.map((room, i) => {
              const isBooked = bookedRooms.includes(room.name);

              return (
                <div
                  key={i}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl"
                >
                  <img
                    src={roomType.img}
                    alt={room.name}
                    className="w-full h-64 object-cover"
                  />

                  <div className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-xl font-semibold">{room.name}</h3>

                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm ${
                          isBooked ? "bg-red-600" : "bg-green-600"
                        }`}
                      >
                        {isBooked ? tr.room_booked : tr.room_available}
                      </span>
                    </div>

                    <p className="text-gray-600 mb-2">
                      {roomType.description}
                    </p>

                    <p className="text-sm mb-2">
                      {tr.room_capacity}: {roomType.capacity}
                    </p>

                    <p className="text-sm mb-2">
                      {tr.room_price}: {roomType.price}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {roomType.amenities.map((amenity, j) => (
                        <span
                          key={j}
                          className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <button
                      disabled={isBooked}
                      className={`w-full px-6 py-3 rounded-xl shadow text-white transition-all duration-300 ${
                        isBooked
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                      onClick={() => {
                        if (isBooked) return;
                        if (!user) {
                          alert(tr.need_login);
                          return;
                        }
                        setSelectedRoom({
                          ...room,
                          type: roomType.type,
                          price: roomType.price,
                        });
                      }}
                    >
                      {isBooked ? tr.room_booked : tr.room_book_button}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {selectedRoom && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-start overflow-y-auto z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-2xl mt-20 mb-10 relative">
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-xl"
              onClick={() => setSelectedRoom(null)}
            >
              ✕
            </button>

            <BookingForm
              room={selectedRoom}
              onClose={() => setSelectedRoom(null)}
            />
          </div>
        </div>
      )}

      <FloatingButton />
      <Footer />
    </div>
  );
}
