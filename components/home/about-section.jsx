import Image from "next/image";
import React from "react";
import Button from "../ui/button";
import { User } from "lucide-react";

export default function AboutSection() {
  return (
    <div className="lg:px-20 px-10 lg:py-30 py-20 grid md:grid-cols-2 grid-cols-1 gap-10 place-items-center-safe justify-center items-center w-full bg-[url('/images/section.jpg')] bg-cover bg-center bg-no-repeat bg-blend-lighten bg-[rgba(255,255,255,0.6)]">
      <div
        className="relative rounded-md object-cover bg-primary pb-[3%] mr-5"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <Image
          width={490}
          height={490}
          alt="kid5"
          src="/images/kids/kid5.jpg"
          className="ml-[3%] -mt-[5%] rounded-md object-cover h-full w-full z-50 "
        />
      </div>
      <div
        className="grid gap-8 flex-1/2"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <div className="grid space-y-3">
          <h4 className="font-medium text-md uppercase">
            WELCOME TO STITCH NON-PROFIT CHARITY
          </h4>
          <h1 className="font-bold text-lg">
            Helping Each Other Can Make World Better
          </h1>
          <p className="text-md">
            We help companies develop powerful corporate social responsability,
            grantmaking, and employee engagement strategies. Our impact is about
            more than moving money to where it’s needed most it’s also about
            helping nonprofits access information and ideas that will help them
            listen, lean and grow.
          </p>
        </div>
        <ul className="font-medium list-disc ml-3 space-y-2">
          <li>Praesent feugiat sem mattis.</li>
          <li>Premium services beyond you.</li>
          <li>A wonderful serenity.</li>
          <li>Set a link back to this photo.</li>
        </ul>
        <div className="">
          <Button className="font-medium">
            <User className="w-4" />
            Devenir membre
          </Button>
        </div>
      </div>
    </div>
  );
}
