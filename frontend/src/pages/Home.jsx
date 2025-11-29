
import React, { useEffect, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import banner from "../assets/banner.jpg";
import vitri from "../assets/vitri.JPG";
import lsht from "../assets/congsuoicoc.jpg";
import tiepgiap from "../assets/tiepgiap.JPG";
import ccth1 from "../assets/ccth1.jpg";
import ccth2 from "../assets/ccth2.jpg";
import ccth3 from "../assets/ccth3.jpg";
import tamnhin from "../assets/tamnhin.jpg";
import vuichoi from "../assets/vuichoi.jpg";
import amthuc from "../assets/amthuc.jpg";
import bugalow from "../assets/bugalow.jpg";
import doingu from "../assets/doingu.jpg";

import Footer from "../components/Footer";
import FloatingButton from "../components/FloatingButton";
import { LanguageContext } from "../components/LanguageContext";
import { homeTranslations } from "../translations/home"; 

export default function Home() {
  const { lang } = useContext(LanguageContext);
  const tr = homeTranslations[lang] || homeTranslations.vi;

  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <div className="overflow-hidden bg-green-100">

      <section
        className="w-full h-[500px] bg-center bg-fixed bg-cover flex flex-col justify-center items-center text-white relative"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center px-4">
          <h1
            className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent 
            bg-gradient-to-r from-green-400 via-green-600 to-green-800 
            animate-fadeIn glow-text"
          >
            {tr.banner_title}
          </h1>

          <p
            className="mt-4 text-xl md:text-2xl font-semibold text-white/90 drop-shadow-md 
            animate-fadeIn"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {tr.banner_sub}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16 space-y-20 text-gray-700 ">
  
        <section data-aos="fade-up">
          <h2 className="text-3xl font-bold text-green-700 mb-6">
            {tr.section1_title}
          </h2>

          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4 leading-relaxed">
              <p>{tr.section1_p1}</p>
              <ul className="list-disc list-inside space-y-2">
                <li>{tr.section1_li1}</li>
                <li>{tr.section1_li2}</li>
                <li>{tr.section1_li3}</li>
              </ul>
              <p>{tr.section1_p2}</p>
            </div>

            <img
              src={vitri}
              className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        </section>

 
        <section data-aos="fade-up">
          <h2 className="text-3xl font-bold text-green-700 mb-6">
            {tr.section2_title}
          </h2>

          <div className="grid md:grid-cols-2 gap-6 items-center">
            <img
              src={tiepgiap}
              className="rounded-xl shadow-xl object-cover w-full h-[340px]
              transition-transform duration-500 hover:scale-[1.03]"
            />

            <ul className="list-disc ml-6 space-y-3 leading-relaxed">
              <li>{tr.section2_li1}</li>
              <li>{tr.section2_li2}</li>
              <li>{tr.section2_li3}</li>
              <li className="font-semibold text-green-700">
                {tr.section2_li4}
              </li>
            </ul>
          </div>

          <div
            className="mt-8 rounded-xl overflow-hidden shadow-xl"
            data-aos="zoom-in"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.8403016403104!2d105.735263!3d21.553098900000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134dfdc6f10e8a3%3A0xe1247e1ca89eda1!2zU3Xhu5FpIEPhu5FjIEhvbWVzdGF5!5e0!3m2!1svi!2s!4v1763478947014!5m2!1svi!2s"
              width="100%"
              height="380"
              loading="lazy"
            ></iframe>
          </div>
        </section>

  
        <section data-aos="fade-up">
          <h2 className="text-3xl font-bold text-green-700 mb-8">
            {tr.section3_title}
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 leading-relaxed">
              <p>{tr.section3_p1}</p>
              <p>{tr.section3_p2}</p>
              <p>{tr.section3_p3}</p>
              <p>{tr.section3_p4}</p>
            </div>

            <img
              src={lsht}
              className="rounded-xl shadow-lg w-full h-[350px] object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        </section>


        <section data-aos="fade-up">
          <h2 className="text-3xl font-bold text-green-700 mb-8">
            {tr.section4_title}
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col gap-4">
              {[ccth2, ccth1, ccth3].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="rounded-xl shadow-lg h-[170px] object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              ))}
            </div>

            <div className="bg-green-50 p-6 md:p-8 rounded-xl shadow leading-relaxed">
              <p className="mb-4">{tr.section4_p1}</p>

              <p className="mb-4">{tr.section4_p2}</p>

              <ul className="list-disc ml-6 space-y-2 mb-4">
                <li>{tr.section4_ul1}</li>
                <li>{tr.section4_ul2}</li>
                <li>{tr.section4_ul3}</li>
              </ul>

              <p className="mb-4">{tr.section4_p3}</p>

              <p>{tr.section4_p4}</p>
            </div>
          </div>
        </section>


        <section className="space-y-8" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-green-700">
            {tr.section5_title}
          </h2>

          <div
            className="bg-green-50 p-6 md:p-8 rounded-xl shadow"
            data-aos="fade-right"
          >
            <h3 className="font-bold text-xl mb-2">
              {tr.vision_title}
            </h3>
            <p>{tr.vision_text}</p>
          </div>

          <div
            className="grid md:grid-cols-2 gap-6 items-center"
            data-aos="fade-left"
          >
            <img
              src={tamnhin}
              className="rounded-xl shadow-lg w-full h-[360px] object-cover transition-transform duration-500 hover:scale-[1.03]"
            />

            <div className="bg-green-50 p-6 md:p-8 rounded-xl shadow">
              <h3 className="font-bold text-xl mb-2">
                {tr.mission_title}
              </h3>
              <ul className="list-disc ml-6 space-y-2 leading-relaxed">
                <li>{tr.mission_li1}</li>
                <li>{tr.mission_li2}</li>
                <li>{tr.mission_li3}</li>
                <li>{tr.mission_li4}</li>
              </ul>
            </div>
          </div>
        </section>


        <section data-aos="fade-up">
          <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">
            {tr.section6_title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { img: bugalow, text: tr.space1 },
              { img: amthuc, text: tr.space2 },
              { img: vuichoi, text: tr.space3 },
            ].map((item, i) => (
              <div
                key={i}
                className="group cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={100 * (i + 1)}
              >
                <div className="overflow-hidden rounded-xl shadow-lg h-[300px]">
                  <img
                    src={item.img}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-center mt-2 font-medium group-hover:text-green-700 transition">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2
            className="text-3xl font-bold text-green-700 mb-8 text-center"
            data-aos="fade-down"
          >
            {tr.section7_title}
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <ul className="list-disc ml-6 space-y-4">
              {[tr.staff1, tr.staff2, tr.staff3, tr.staff4].map((txt, i) => (
                <li
                  key={i}
                  data-aos="fade-right"
                  data-aos-delay={100 * (i + 1)}
                  className="hover:translate-x-1 transition-transform"
                >
                  {txt}
                </li>
              ))}
            </ul>

            <div data-aos="fade-left" data-aos-delay="500">
              <div className="overflow-hidden rounded-xl shadow-lg h-[500px]">
                <img
                  src={doingu}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <FloatingButton />

      <footer className="mt-16">
        <Footer />
      </footer>
    </div>
  );
}
