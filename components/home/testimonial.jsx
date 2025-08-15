import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import React from "react";
import TitleContent from "../title-content";

export default function Testimonial() {
  return (
    <div className="grid gap-8 py-20 md:py-30 px-10 md:px-20 items-center justify-items-center">
      <TitleContent
        subtitle={"TESTIMONIALS"}
        title={"Trusted by Thousand of People & Companies"}
        content={
          "At Stitch Cleaning Service, let us help you solve problems so that you can focus on your mission. We support business through periods of expansion, succession."
        }
      />
      <div
        className="mt-10 md:mt-20 md:max-w-250 w-auto grid items-start justify-center space-y-15"
        data-aos="fade-up"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 justify-items-center md:gap-10 gap-5">
          <div className="relative md:h-[354px] h-auto md:w-auto w-full">
            <Image
              width={354}
              height={354}
              alt="Image"
              src="/images/formations/football.jpg"
              className="rounded-md object-cover md:h-full h-70 md:w-90 w-full"
            />
            <Image
              width={100}
              height={100}
              alt="Image"
              src="/images/elipses/elipse3.png"
              className="absolute -top-10 rounded-md object-cover -left-10 -z-1"
            />
          </div>
          <div className="grid gap-5 items-center">
            <div className="bg-secondary md:max-h-[258px] h-auto w-full p-8 grid space-y-5 items-start justify-between rounded-sm">
              <p>
                “ Sed vel tristique non arcu nulla neque amet mauris. Mi purus
                dictum pellentesque neque nullam felis elementum. Sed vel
                tristique non arcu nulla neque amet mauris. Mi purus dictum
                pellentesque neque nullam felis elementum. Sed vel tristique non
                arcu nulla neque amet mauris. Mi purus dictum pellentesque neque
                nullam felis elementum.”
              </p>
              <div className="grid">
                <h4 className="text-md font-medium">Ashley Georgina</h4>
                <p>Spécialist Gymnase</p>
              </div>
            </div>
            <div className="flex justify-end items-center space-x-2">
              <ArrowLeft className="h-5 text-primary-400 hover:cursor-pointer" />
              <ArrowRight className="h-5 text-primary hover:cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center space-x-4">
          <div className="h-1 w-4 bg-primary rounded-sm"></div>
          <div className="h-1 w-4 bg-primary-400 rounded-sm"></div>
          <div className="h-1 w-4 bg-primary-400 rounded-sm"></div>
          <div className="h-1 w-4 bg-primary-400 rounded-sm"></div>
        </div>
      </div>
    </div>
  );
}
