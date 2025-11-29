

import React, { useEffect, useState, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import FloatingButton from "../components/FloatingButton";
import Footer from "../components/Footer";
import BookingFormAmThuc from "../pages/BookingFormAmThuc";

import { LanguageContext } from "../components/LanguageContext";
import { amThucTranslations } from "../translations/amThucTranslations";

import metdongque from "../assets/amthuc/metdongque.jpg";
import lauttc from "../assets/amthuc/lauthapcam.jpg";
import nuongbbq from "../assets/amthuc/nuongbbq.jpg";
import chaochim from "../assets/amthuc/lauchaochim.jpg";
import gaden from "../assets/amthuc/gaden.jpg";
import cbty from "../assets/amthuc/cobom tình yêu.jpg";
import vit from "../assets/amthuc/vit.jpg";


import {
  FaDrumstickBite,
  FaFish,
  FaLeaf,
  FaHotdog,
  FaSeedling,
  FaCarrot,
  FaCocktail,
  FaEgg,
  FaPepperHot,
  FaBreadSlice,
  FaCheese,
  FaWineBottle,
  FaAppleAlt
} from "react-icons/fa";

export default function AmThuc() {
  const [openFormMenu, setOpenFormMenu] = useState(null);
  const { lang } = useContext(LanguageContext);
  const tr = amThucTranslations[lang];

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  
  const iconMap = {
    "Gà nướng": <FaDrumstickBite className="inline mr-2 text-orange-500" />,
    "Thịt nướng": <FaDrumstickBite className="inline mr-2 text-red-600" />,
    "Cá suối cuốn lá nốt": <FaFish className="inline mr-2 text-blue-400" />,
    "Bò sốt tiêu đen": <FaPepperHot className="inline mr-2 text-black" />,
    "Nộm theo mùa": <FaLeaf className="inline mr-2 text-green-500" />,
    "Bê xào xả ớt": <FaPepperHot className="inline mr-2 text-red-500" />,
    "Xôi lạc": <FaBreadSlice className="inline mr-2 text-yellow-600" />,
    "Khoai lang kén": <FaCarrot className="inline mr-2 text-yellow-400" />,
    "Rau củ luộc": <FaLeaf className="inline mr-2 text-green-400" />,
    "Canh chua mộc": <FaWineBottle className="inline mr-2 text-green-700" />,
    "Bún/Cơm": <FaCheese className="inline mr-2 text-yellow-500" />,
    "Hoa quả tráng miệng": <FaAppleAlt className="inline mr-2 text-pink-400" />,
    "Bò lúc lắc": <FaDrumstickBite className="inline mr-2 text-red-600" />,
    "Ba chỉ heo": <FaDrumstickBite className="inline mr-2 text-pink-600" />,
    "Nầm heo": <FaHotdog className="inline mr-2 text-red-500" />,
    "Bò tảng": <FaDrumstickBite className="inline mr-2 text-red-700" />,
    "Cánh gà": <FaDrumstickBite className="inline mr-2 text-orange-400" />,
    "Xúc xích": <FaHotdog className="inline mr-2 text-orange-600" />,
    "Xiên đậu bắp": <FaSeedling className="inline mr-2 text-green-600" />,
    "Xiên nấm": <FaLeaf className="inline mr-2 text-green-700" />,
    "Ngô khoai nướng": <FaCarrot className="inline mr-2 text-yellow-500" />,
    "Rau thơm, rau ăn kèm": <FaLeaf className="inline mr-2 text-green-500" />,
    "Kim chi": <FaPepperHot className="inline mr-2 text-red-500" />,
    "Salad": <FaLeaf className="inline mr-2 text-green-600" />,
    "Beafsteck": <FaDrumstickBite className="inline mr-2 text-red-600" />,
    "Mỳ ý sốt bò bằm": <FaBreadSlice className="inline mr-2 text-yellow-500" />,
    "Lườn ngỗng hun khói": <FaDrumstickBite className="inline mr-2 text-red-500" />,
    "Nước ép": <FaCocktail className="inline mr-2 text-orange-400" />,
    "Trứng gà ta": <FaEgg className="inline mr-2 text-yellow-400" />,
    "Chim bồ câu": <FaDrumstickBite className="inline mr-2 text-orange-500" />,
  };


  const imgMap = {
    metdongque,
    bbq: nuongbbq,
    launuong: lauttc,
    vit,
    combo: cbty,
    lauttc,
    lauchaominh: chaochim,
    gaden
  };

  return (
    <div className="w-full bg-green-50 text-gray-700">
      <h1
        className="text-4xl md:text-5xl font-bold text-green-700 text-center py-12"
        data-aos="fade-down"
      >
        {tr.page_title}
      </h1>

      
      {tr.menus.map((menu, idx) => (
        <section
          key={idx}
          className="w-full py-16 px-4 bg-yellow-100"
          data-aos="fade-up"
        >
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
            
            
            <div className="w-full md:w-1/2 h-64 md:h-96 overflow-hidden rounded-xl shadow-lg">
              <img
                src={imgMap[menu.key] || metdongque}
                alt={menu.title}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>

            
            <div className="w-full md:w-1/2">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">{menu.title}</h2>

              
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                {(menu.items || menu.items1)?.map((item, i) => (
                  <li key={i}>
                    {iconMap[item] || (
                      <FaLeaf className="inline mr-2 text-green-500" />
                    )}
                    {item}
                  </li>
                ))}

                
                {menu.items2 &&
                  menu.items2.map((item, i) => (
                    <li key={`x-${i}`}>
                      {iconMap[item] || (
                        <FaLeaf className="inline mr-2 text-green-500" />
                      )}
                      {item}
                    </li>
                  ))}
              </ul>

              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-2 md:space-y-0 mb-4">
                <div className="space-y-1">
                  {menu.price.adult && <p>• {menu.price.adult}</p>}
                  {menu.price.child && <p>• {menu.price.child}</p>}
                  {menu.price.under1m && <p>• {menu.price.under1m}</p>}
                </div>

                <div className="flex flex-col text-gray-600 italic ml-0 md:ml-8">
                  {menu.desc.map((d, i) => (
                    <p key={i}>{d}</p>
                  ))}
                </div>
              </div>

              <button
                className="bg-green-600 text-white px-6 py-3 rounded-xl shadow hover:bg-green-700 transition-all duration-300"
                onClick={() => setOpenFormMenu(menu.title)}
              >
                {lang === "vi" ? "Đặt ngay" : "Book now"}
              </button>
            </div>
          </div>
        </section>
      ))}

    
      {openFormMenu && (
        <BookingFormAmThuc
          menuTitle={openFormMenu}
          onClose={() => setOpenFormMenu(null)}
        />
      )}

      <FloatingButton />
      <Footer />
    </div>
  );
}
