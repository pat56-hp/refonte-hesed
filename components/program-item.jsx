import Image from "next/image";
import React from "react";

export default function ProgramItem({ image, title, content, delay = 0 }) {
  return (
    <div
      className="w-auto md:w-80 flex flex-col justify-center items-center space-y-5 border-2 border-border rounded-md px-5 py-10"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="flex items-center justify-center rounded-full bg-primary w-20 h-20 ">
        <Image
          src={image}
          width={100}
          height={100}
          alt="icon1"
          className="w-10"
        />
      </div>
      <div className="gap space-y-2 text-center">
        <h5 className="text-md font-semibold">{title}</h5>
        <p>{content}</p>
      </div>
    </div>
  );
}
