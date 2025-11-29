
import React, { useContext } from "react";
import { LanguageContext } from "../components/LanguageContext";

export default function NewsCard({ news, index }) {
  const { lang } = useContext(LanguageContext);

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className="bg-green-50 p-6 rounded-xl shadow-lg transition-transform hover:scale-105"
    >
      <h3 className="font-bold text-lg mb-2 text-green-800">{news.title}</h3>
      <p className="text-sm text-gray-600 mb-2">{news.source}</p>
      <p className="text-gray-700 mb-4">{news.summary}</p>

      <a
        href={news.link}
        target="_blank"
        rel="noreferrer"
        className="inline-block px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800 transition"
      >
        {lang === "vi" ? "Xem bài viết" : "Read article"}
      </a>
    </div>
  );
}
