import { Phone, User } from "lucide-react";
import React from "react";
import Button from "../ui/button";
import Image from "next/image";

export default function Banner() {
  return (
    <div className="min-w-screen w-full">
      <main className="py-20 w-full bg-[url('/images/banner.jpg')] bg-blend-lighten bg-[rgba(255,255,255,0.1)] bg-cover bg-no-repeat">
        <div className="grid lg:grid-cols-2 grid-cols-1 lg:space-x-14 justify-center place-content-center justify-items-center w-full lg:px-20 px-10 h-full">
          <div className="w-auto md:text-left text-center space-y-10 relative ">
            <div
              className="grid space-y-3"
              data-aos="fade-up"
              data-aos-delay="0"
            >
              <h4
                className="font-medium text-md uppercase"
                /*                 data-aos="fade-up"
                data-aos-duration="400"
                data-aos-delay="0"
 */
              >
                ALWAYS DONATE FOR CHILDRENS
              </h4>
              <h1
                className="font-bold text-lg"
                /*                 data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay="200"
 */
              >
                Lend a Helping Hand to Those in Need
              </h1>
              <p
                className="text-md"
                /*                 data-aos="fade-up"
                data-aos-delay="400"
                data-aos-duration="800"
 */
              >
                We help companies develop powerful corporate social
                responsability, grantmaking, and employee engagement strategies.
              </p>
            </div>
            <img
              src="/images/fleche.png"
              className="w-25 absolute right-10 bottom-0 hidden lg:inline"
              data-aos="fade-in"
            />
            <div
              className="flex justify-center md:justify-start gap-5"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <Button className="font-medium">
                <User className="w-4" />
                Devenir membre
              </Button>
              <Button className="!text-foreground bg-white font-medium hover:bg-foreground hover:!text-white">
                <Phone className="w-4" />
                Nous contacter
              </Button>
            </div>
            <div
              className="hidden lg:flex justify-center absolute right-[-40] bottom-[-60]"
              data-aos="zoom-in"
            >
              <div className="bg-white text-center  py-4 px-8 rounded-md !w-auto">
                <span className="text-sm font-semibold">+4k membres</span>
                <div className="flex space-x-[-3px] mt-2">
                  <Image
                    src="/images/kids/kid1.jpg"
                    width={30}
                    height={30}
                    className="bg-secondary w-[30px] h-[30px] rounded-full object-cover object-top"
                    alt="kid1"
                  />
                  <Image
                    src="/images/kids/kid2.jpg"
                    width={30}
                    height={30}
                    className="bg-secondary w-[30px] h-[30px] rounded-full object-cover object-top"
                    alt="kid1"
                  />
                  <Image
                    src="/images/kids/kid3.jpg"
                    width={30}
                    height={30}
                    className="bg-secondary w-[30px] h-[30px] rounded-full object-cover object-top"
                    alt="kid1"
                  />
                  <Image
                    src="/images/kids/kid4.jpg"
                    width={30}
                    height={30}
                    className="bg-secondary w-[30px] h-[30px] rounded-full object-cover object-top"
                    alt="kid1"
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className="hidden lg:block h-[370px] w-[550px] relative"
            style={{
              backgroundImage: 'url("images/elipses/elipse1.png")',
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
            data-aos="zoom-in-left"
          >
            <div
              className="h-[160px] w-[160px] absolute top-5 left-[-30]"
              data-aos="zoom-in-left"
            >
              <Image
                src="/images/banner1.jpg"
                fill={true}
                className="bg-white p-1 rounded-full object-cover"
                alt="banner1"
              />
            </div>
            <div
              className="w-[300px] h-[200px] absolute top-[-20] right-18"
              data-aos="zoom-in-left"
            >
              <Image
                src="/images/banner2.jpg"
                fill={true}
                className="bg-white p-0.5 rounded-lg object-cover"
                alt="banner2"
              />
            </div>
            <div
              className="w-[300px] h-[200px] absolute bottom-[-20] left-30"
              data-aos="zoom-in-left"
            >
              <Image
                src="/images/banner3.jpg"
                fill={true}
                className="bg-white p-0.5 rounded-lg object-cover"
                alt="banner3"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
