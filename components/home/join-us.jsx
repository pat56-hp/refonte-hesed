import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import React from "react";

export default function JoinUs() {
  return (
    <div className="lg:px-20 lg:py-30 py-20 px-10 bg-secondary grid md:grid-cols-2 grid-cols-1 gap-10 justify-center items-center place-items-center-safe w-full ">
      <div className="grid gap-8">
        <div className="grid space-y-3" data-aos="fade-up" data-aos-delay="100">
          <h4 className="font-medium text-md uppercase">WHY JOIN US</h4>
          <h1 className="font-bold text-lg">
            Join Your Hands with Us for A Better Life and Future
          </h1>
          <p className="text-md">
            Join the community to give education for the childrens and together
            make them educated for their lives. We help companies develop
            powerful corporate.
          </p>
        </div>
        <div className="grid space-y-6" data-aos="fade-up" data-aos-delay="300">
          <div className="grid space-y-2">
            <div className="flex items-center font-bold space-x-2">
              <ShieldCheck className="h-4" />
              <h5 className="text-md  uppercase">ÉCONOMIE SOCIALE</h5>
            </div>
            <p className="ml-8">
              We help companies develop powerful corporate social responsablity,
              grantmaking, and employee engagement strategies. Our impact is
              about more than moving money.
            </p>
          </div>
          <div className="grid space-y-2">
            <div className="flex items-center font-bold space-x-2">
              <ShieldCheck className="h-4" />
              <h5 className="text-md  uppercase">ÉDUCATION ET CULTURE</h5>
            </div>
            <p className="ml-8">
              We help companies develop powerful corporate social responsablity,
              grantmaking, and employee engagement strategies. Our impact is
              about more than moving money.
            </p>
          </div>
          <div className="grid space-y-2">
            <div className="flex items-center font-bold space-x-2">
              <ShieldCheck className="h-4" />
              <h5 className="text-md  uppercase">POLITIQUE</h5>
            </div>
            <p className="ml-8">
              We help companies develop powerful corporate social responsablity,
              grantmaking, and employee engagement strategies. Our impact is
              about more than moving money.
            </p>
          </div>
        </div>
      </div>
      <div
        className="relative w-full h-[400px] flex items-center justify-center"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <Image
          width={450}
          height={400}
          alt="kid5"
          src="/images/join-us.jpg"
          className="rounded-md object-cover h-full z-50"
        />
        <Image
          width={550}
          height={390}
          alt="kid5"
          src="/images/elipses/elipse2.png"
          className="rounded-md absolute bottom-8 ml-[-20px] mb-[-100px] md:inline hidden"
        />
      </div>
    </div>
  );
}
