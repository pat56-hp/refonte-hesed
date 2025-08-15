import { Facebook, Instagram, Mail, MapPin, Phone, X } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <div className="text-background bg-[url('/images/site-footer-bg.jpg')] bg-no-repeat bg-cover">
      <div className="gap justify-items-center bg-[rgba(40,55,52,0.95)]">
        <div className="md:px-20 px-10 ">
          <div className="py-10 flex lg:flex-row flex-col items-start space-x-20">
            <div
              className="space-y-2 w-80"
              data-aos="fade-up"
              data-aos-delay="0"
            >
              <h2 className="text-[24px] font-bold">Hesed Organization</h2>
              <p>
                Hesed se consacre à aider les enfants défavorisés à développer
                un talent, à aller à l'école, à vivre dans un environnement sûr
                et à avoir un avenir financièrement sûr et prospère.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 lg:justify-items-normal justify-items-normal gap-2">
              <div
                className="space-y-2"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <h2 className="text-[24px] font-bold">Liens utiles</h2>
                <ul className="space-y-1 text-md">
                  <li>
                    <Link href={"#"}>A propos</Link>
                  </li>
                  <li>
                    <Link href={"#"}>Trouver un centre</Link>
                  </li>
                  <li>
                    <Link href={"#"}>Programmes & événements</Link>
                  </li>
                  <li>
                    <Link href={"#"}>Devenir membre</Link>
                  </li>
                </ul>
              </div>
              <div
                className="space-y-2"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <h2 className="text-[24px] font-bold">Légals</h2>
                <ul className="space-y-1 text-md">
                  <li>
                    <Link href={"#"}>Termes & conditions</Link>
                  </li>
                  <li>
                    <Link href={"#"}>Politiques de confientialitése</Link>
                  </li>
                  <li>
                    <Link href={"#"}>Conditions générales</Link>
                  </li>
                </ul>
              </div>
              <div
                className="space-y-2"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <h2 className="text-[24px] font-bold">Contact</h2>
                <ul className="space-y-1 text-md">
                  <li>
                    <Link href="#" className="flex items-center">
                      <MapPin className="h-4" />{" "}
                      <span className="">
                        8700 Stonebrook pkwy # 674 Frisco, Tx 75034
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="flex items-center">
                      <Mail className="h-4" /> <span>info@hesedorg.org</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="flex items-center">
                      <Phone className="h-4" /> <span>(+123) 5462 3257</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-border-secondary border-[0.1px]"></div>
          <div className="py-10 grid md:grid-cols-3 md:justify-items-normal justify-items-center grid-cols-1">
            <ul className="flex space-x-2 items-center text-foreground">
              <li className="bg-mute h-[30px] w-[30px] flex items-center justify-center rounded-full hover:bg-primary hover:text-white hover:cursor-pointer transition-colors duration-150">
                <Link
                  href="https://facebook.com"
                  className="hover:!text-white transition-colors duration-100"
                >
                  <Facebook className="h-4" />
                </Link>
              </li>
              <li className="bg-mute h-[30px] w-[30px] flex items-center justify-center rounded-full hover:bg-primary hover:text-white hover:cursor-pointer transition-colors duration-150">
                <Link
                  href="https://facebook.com"
                  className="hover:!text-white transition-colors duration-100"
                >
                  <X className="text-text h-4" />
                </Link>
              </li>
              <li className="bg-mute h-[30px] w-[30px] flex items-center justify-center rounded-full hover:bg-primary hover:text-white hover:cursor-pointer transition-colors duration-150">
                <Link
                  href="https://facebook.com"
                  className="hover:!text-white transition-colors duration-100"
                >
                  <Instagram className="text-text h-4" />
                </Link>
              </li>
              <li className="bg-mute h-[30px] w-[30px] flex items-center justify-center rounded-full hover:bg-primary hover:text-white hover:cursor-pointer transition-colors duration-150">
                <Link
                  href="https://facebook.com"
                  className="hover:!text-white transition-colors duration-100"
                >
                  <Mail className="text-text h-4" />
                </Link>
              </li>
            </ul>
            <p className="font-medium md:mt-0 mt-4 self-center text-center">
              © Copyright 2025 - Hesed Organization
            </p>
            <p className="font-medium self-center md:text-end text-center">
              Design by{" "}
              <Link
                href="https://github.com/pat56-hp"
                target="_blank"
                className="font-medium text-md"
              >
                Pat56-hp
              </Link>
            </p>
          </div>{" "}
        </div>
      </div>
    </div>
  );
}
