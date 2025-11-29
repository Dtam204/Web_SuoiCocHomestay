
import React, { useEffect, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import viewsuoi from "../assets/tiepgiap.JPG";
import dapxe from "../assets/canhquan/dapxe.jpg";
import beboi from "../assets/canhquan/beboitn.jpg";
import cheothuyen from "../assets/canhquan/cheothuyen.jpg";
import khututri from "../assets/canhquan/khutreem.jpg";
import pickleball from "../assets/canhquan/pickleball.jpg";
import teambuilding from "../assets/canhquan/sk+farm.jpg";

import Footer from "../components/Footer";
import FloatingButton from "../components/FloatingButton";
import { LanguageContext } from "../components/LanguageContext";
import { canhQuanTranslations } from "../translations/canhQuanTranslations";

export default function CanhQuan() {
  const { lang } = useContext(LanguageContext);
  const tr = canhQuanTranslations[lang] || canhQuanTranslations.vi;

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const images = [viewsuoi, dapxe, beboi, cheothuyen, khututri, pickleball, teambuilding];

  const activities = tr.activities.map((item, idx) => ({
    ...item,
    img: images[idx],
  }));

  return (
    <div className="bg-green-100">
      <div className="max-w-6xl mx-auto px-4 py-16 space-y-20 text-gray-700 ">
        <h1
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 
          bg-clip-text text-transparent 
          bg-gradient-to-r from-green-400 via-green-600 to-green-800 
          drop-shadow-lg"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          {tr.pageTitle}
        </h1>

        {activities.map((item, idx) => (
          <section
            key={idx}
            className={`flex flex-col md:flex-row items-center gap-8 ${
              idx % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
            data-aos="fade-up"
          >
            <div className="w-full md:w-1/2 h-64 md:h-96 overflow-hidden rounded-xl shadow-lg">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="w-full md:w-1/2 text-gray-800">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                {item.title}
              </h2>
              <p className="text-lg leading-relaxed">{item.desc}</p>
            </div>
          </section>
        ))}
      </div>

      <FloatingButton />

      <footer className="mt-16">
        <Footer />
      </footer>
    </div>
  );
}
