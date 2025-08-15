import React from "react";
import Button from "./ui/button";

export default function Newsletter() {
  return (
    <div className="w-full bg-mute grid grid-cols-1 md:grid-cols-2 gap-3 items-center md:px-20 px-10 py-10">
      <div className="space-y-2">
        <h4 className="text-[25px] font-semibold">Newsletter</h4>
        <p className="text-newsletter">
          Inscrivez-vous à notre newsletter pour rester informé sur toute notre
          actualité
        </p>
      </div>
      <div className="flex gap-2 lg:justify-end">
        <input
          className="bg-background py-3 px-4 lg:w-80 rounded-sm border-border w-auto placeholder:text-border-secondary placeholder:text-sm focus-visible:border-primary-400 active:border-primary-400"
          type="text"
          placeholder="monadresse@email.com"
        />
        <Button className="px-6 ">Je m'inscris</Button>
      </div>
    </div>
  );
}
