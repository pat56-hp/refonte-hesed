import React from "react";
import Button from "./ui/button";
import { Check } from "lucide-react";

export default function PricingItem() {
  return (
    <div
      className="bg-secondary sm:w-100 w-auto grid grid-cols-1 gap-8 border-border border-2 rounded-md p-5"
      data-aos="fade-up"
    >
      <div className="flex justify-between items-center">
        <h5 className="text-md font-bold">Starter</h5>
        <div className="bg-background text-xs px-5 py-1 rounded-lg font-medium">
          Populaire
        </div>
      </div>
      <div className="flex items-center gap-4">
        <h2 className="text-[33px] font-bold">35.000 FCFA</h2>
        <span className="text-[20px] font-medium">/ mois</span>
      </div>
      <div className="bg-background grid space-y-8 p-4 rounded-md">
        <ul className="space-y-4">
          <li className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full bg-primary flex justify-center items-center p-0.5">
              <Check className="text-background" />
            </div>
            <span>Production-ready web/app designs</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full bg-primary flex justify-center items-center p-0.5">
              <Check className="text-background" />
            </div>
            <span>Senior designer at your service</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full bg-primary flex justify-center items-center p-0.5">
              <Check className="text-background" />
            </div>
            <span>Priority support & delivery</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full bg-primary flex justify-center items-center p-0.5">
              <Check className="text-background" />
            </div>
            <span>Private Trello board</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full bg-primary flex justify-center items-center p-0.5">
              <Check className="text-background" />
            </div>
            <span>Weekly sync calls</span>
          </li>
          <li className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full bg-primary flex justify-center items-center p-0.5">
              <Check className="text-background" />
            </div>
            <span>Web development using Framer</span>
          </li>
        </ul>
        <Button className="text-[18px] justify-center py-3 !rounded-lg">
          Profiter de l'offre
        </Button>
      </div>
    </div>
  );
}
