import React from "react";
import ProgramItem from "../program-item";
import TitleContent from "../title-content";

export default function Programm() {
  return (
    <div className="flex flex-col gap-8 px-10 py-20 md:py-30 md:px-20 justify-center items-center">
      <TitleContent
        title={"We Are Here to Help Them"}
        subtitle={"H1 PROGRAM"}
        content={
          "Le réseau mondial du sport, de l’éducation et de la culture au service de l’humanité"
        }
      />
      <div
        className="mt-10 md:mt-20 grid lg:grid-cols-3 md:grid-cols-2 justify-center md:gap-20 gap-10"
        data-aos-delay="100"
      >
        <ProgramItem
          image={"/icons/icon3.png"}
          title={"Problèmes"}
          content={
            "We help companies develop powerful corporate social responsablity, grantmaking, and employee engagement strategies."
          }
          delay={200}
        />
        <ProgramItem
          image={"/icons/icon4.png"}
          title={"Solutions"}
          content={
            "We help companies develop powerful corporate social responsablity, grantmaking, and employee engagement strategies."
          }
          delay={400}
        />
        <ProgramItem
          image={"/icons/icon5.png"}
          title={"Défis"}
          content={
            "We help companies develop powerful corporate social responsablity, grantmaking, and employee engagement strategies."
          }
          delay={600}
        />
      </div>
    </div>
  );
}
