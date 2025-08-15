import Image from "next/image";
import React from "react";
import StickItem from "../stick-item";

export default function Stick() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center px-10 py-20">
      <StickItem
        image={"/icons/icon1.png"}
        title="Rejoignez-nous en tant que membre"
        content={
          "Toute personne pouvant enseigner Une acitivité SPORTIVE, EDUCATIVE "
        }
        delay="0"
      />
      <StickItem
        image={"/icons/icon2.png"}
        title="Rejoignez-nous en tant que membre"
        content={
          "Toute personne pouvant enseigner Une acitivité SPORTIVE, EDUCATIVE "
        }
        delay="100"
      />
      <StickItem
        image={"/icons/icon3.png"}
        title="Rejoignez-nous en tant que membre"
        content={
          "Toute personne pouvant enseigner Une acitivité SPORTIVE, EDUCATIVE "
        }
        delay="200"
      />
    </div>
  );
}
