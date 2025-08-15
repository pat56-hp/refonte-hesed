import Image from "next/image";
import React from "react";
import CenterItem from "../center-item";
import TitleContent from "../title-content";

export default function Formation() {
  return (
    <div className="grid place-items-center py-20 px-10 md:px-20 md:py-30">
      <TitleContent
        subtitle={"NOS CENTRES DE FORMATION"}
        title={"Find The Popular Formation Center"}
        content={
          "At Stitch Cleaning Service, let us help you solve problems so that you can focus on your mission. We support business through periods of expansion, succession."
        }
      />
      <div className="mt-10 md:mt-20 grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-5">
        <CenterItem delay={0} />
        <CenterItem delay={200} />
        <CenterItem delay={400} />
        <CenterItem delay={600} />
      </div>
    </div>
  );
}
