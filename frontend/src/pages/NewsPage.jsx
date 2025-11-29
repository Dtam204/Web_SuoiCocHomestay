
import React, { useEffect, useContext } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import NewsCard from "../components/NewsCard";
import { newsList, newsTranslations } from "../data/newsData";
import newsBanner from "../assets/banner.jpg";
import FloatingButton from "../components/FloatingButton";
import Footer from "../components/Footer";
import { LanguageContext } from "../components/LanguageContext";

export default function NewsPage() {
  const { lang } = useContext(LanguageContext);
  const tr = newsTranslations[lang];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div>

      <section
        className="w-full h-[300px] bg-center bg-cover flex flex-col justify-center items-center text-white relative"
        style={{ backgroundImage: `url(${newsBanner})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg animate-fadeIn">
            {tr.page_title}
          </h1>

          <p className="mt-4 text-lg md:text-xl text-white/90 drop-shadow-md animate-fadeIn delay-200">
            {tr.page_desc}
          </p>
        </div>
      </section>


      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsList[lang].map((news, index) => (
            <NewsCard key={news.id} news={news} index={index} />
          ))}
        </div>
      </div>

      <FloatingButton />
      <footer className="mt-16">
        <Footer />
      </footer>
    </div>
  );
}
