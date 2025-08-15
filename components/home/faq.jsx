"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import TitleContent from "../title-content";

const faqData = [
  {
    id: 1,
    question: "Comment s'inscrire en tant que Coach ?",
    answer:
      "Hesed Organisation est une ONG qui lutte contre la pauvreté par le biais du sport, de l'éducation et de la culture. Pour ce faire, nous collaborons avec des entraîneurs, des formateurs, des enseignants, etc.",
  },
  {
    id: 2,
    question: "Comment s'inscrire en tant que Coach ?",
    answer:
      "Hesed Organisation est une ONG qui lutte contre la pauvreté par le biais du sport, de l'éducation et de la culture. Pour ce faire, nous collaborons avec des entraîneurs, des formateurs, des enseignants, etc.",
  },
  {
    id: 3,
    question: "Comment s'inscrire en tant que Coach ?",
    answer:
      "Hesed Organisation est une ONG qui lutte contre la pauvreté par le biais du sport, de l'éducation et de la culture. Pour ce faire, nous collaborons avec des entraîneurs, des formateurs, des enseignants, etc.",
  },
  {
    id: 4,
    question: "Comment s'inscrire en tant que Coach ?",
    answer:
      "Hesed Organisation est une ONG qui lutte contre la pauvreté par le biais du sport, de l'éducation et de la culture. Pour ce faire, nous collaborons avec des entraîneurs, des formateurs, des enseignants, etc.",
  },
];

export default function Faq() {
  const [openItem, setOpenItem] = useState(1);

  return (
    <div className="px-10 md:px-20 py-20 md:py-30 grid justify-center items-center bg-[url('/images/section.jpg')] bg-cover bg-center bg-no-repeat bg-blend-lighten bg-[rgba(255,255,255,0.6)]">
      <TitleContent
        subtitle={"RECENTLY ASKED QUESTIONS"}
        title={"Frequently Asked Questions"}
      />
      <div
        className="md:max-w-200 w-auto mt-10 md:mt-20 grid justify-center space-x-5"
        data-aos="fade-up"
      >
        <div className="divide-y divide-border-secondary w-full">
          {faqData.map((item, key) => (
            <div className="group py-3" key={key}>
              <button
                onClick={() => setOpenItem(item.id)}
                className="w-full py-4 text-left hover:text-primary hover:!bg-transparent focus:outline-none  transition-colors duration-200"
              >
                <div
                  className={`flex items-center justify-between hover:text-primary ${
                    openItem === item.id && "text-primary"
                  }`}
                >
                  <h3 className="text-[18px] font-medium pr-4">
                    {item.question}
                  </h3>
                  {openItem === item.id ? (
                    <ChevronDown className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <ChevronRight className="w-5 h-5 flex-shrink-0" />
                  )}
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openItem === item.id
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-4">
                  <div className=" leading-relaxed">{item.answer}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
