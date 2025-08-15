import React from "react";

export default function TitleContent({ subtitle, title, content = null }) {
  return (
    <div
      className="w-auto lg:w-200 grid space-y-3 text-center items-center justify-center"
      data-aos="fade-up"
    >
      <h4 className="font-medium text-md uppercase">{subtitle}</h4>
      <h1 className="font-bold text-lg">{title}</h1>
      {content && <p className="text-md">{content}</p>}
    </div>
  );
}
