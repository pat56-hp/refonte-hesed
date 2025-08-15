import React from "react";
import PricingItem from "../pricing-item";
import TitleContent from "../title-content";

export default function Pricing() {
  return (
    <div className="grid gap-8 py-20 md:py-30 px-10 md:px-20 justify-center items-center">
      <TitleContent
        subtitle={"Tarification"}
        title={"Plans and Pricing"}
        content={
          "We help companies develop powerful corporate social responsability, grantmaking, and employee engagement strategies."
        }
      />
      <div className="md-10 md:mt-20 grid justify-center space-x-5">
        <PricingItem />
      </div>
    </div>
  );
}
