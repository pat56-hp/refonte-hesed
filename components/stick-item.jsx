import Image from "next/image";
import React from "react";

export default function StickItem({
  image,
  title,
  content,
  dataOs = "fade-up",
  delay = "0",
}) {
  return (
    <div
      className={`grid justify-center text-center place-items-center gap-4 md:flex md:justify-baseline md:text-left md:items-center`}
      data-aos={dataOs}
      data-aos-delay={delay}
    >
      <div className="flex items-center justify-center rounded-full bg-primary p-5">
        <Image
          src={image}
          width={100}
          height={100}
          alt="icon1"
          className="w-10"
        />
      </div>
      <div className="grid space-y-1 flex-1/2">
        <h4 className="text-md font-semibold">{title}</h4>
        <p>{content}</p>
      </div>
    </div>
  );
}
