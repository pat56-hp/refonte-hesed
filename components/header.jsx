import React from "react";
import {
  BarChart3,
  Facebook,
  Heart,
  Instagram,
  Mail,
  MapPin,
  MenuIcon,
  Phone,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "./ui/button";

export default function Header() {
  return (
    <header className="w-full bg-background transition-colors lg:px-20 px-10 py-5 grid gap-5">
      <div className="flex md:flex-row md:justify-between items-center flex-col justify-center gap-5">
        <ul className="flex space-x-2 items-center">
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
        <ul className="md:flex grid grid-cols-2 text-xs text-center items-center">
          <li className="pr-4 border-r-1">
            <Link href="#" className="flex items-center gap-1">
              <MapPin className="h-4" />{" "}
              <span>914 Columbia Avenue - South Milwaukee, WI 56172</span>
            </Link>
          </li>
          <li className="pl-4">
            <Link href="#" className="flex items-center gap-1">
              <Phone className="h-4" /> <span>(+123) 5462 3257</span>
            </Link>
          </li>
        </ul>
      </div>
      <div className="border-border border-[0.5px]"></div>
      <nav className="hidden md:flex justify-between items-center">
        <Image src={"/images/logo.png"} width="72" height="74" alt="logo" />
        <ul className="text-md flex gap-10">
          <li className="text-primary font-semibold">
            <Link href="">Accueil</Link>
          </li>
          <li>
            <Link href="">A propos</Link>
          </li>
          <li>
            <Link href="">Programmes & Événements</Link>
          </li>
          <li>
            <Link href="">Contact</Link>
          </li>
        </ul>
        <div className="flex justify-center items-center gap-3">
          <div className="flex gap-1 justify-center items-center hover:cursor-pointer">
            <Image
              src="/images/user_join_member.png"
              width="45"
              height="45"
              alt="user join member"
              className="rounded-sm"
            />
            <div className="grid gap-1">
              <span className="text-[10px] font-light">Rejoingnez-nous</span>
              <span className="text-xs font-medium">Devenez membre</span>
            </div>
          </div>
          <Button className="font-semibold">
            <Heart className="w-4" /> Faire un don
          </Button>
        </div>
      </nav>
      <div className="md:hidden flex items-center justify-between">
        <Image src={"/images/logo.png"} width="50" height="74" alt="logo" />
        {/* Bouton menu mobile visible uniquement sur mobile */}
        <button
          className="menu-mobile p-2 rounded-md hover:bg-none focus:outline-none focus:ring-2 focus:ring-primary-400 focus:bg-none"
          aria-label="Ouvrir le menu"
        >
          <MenuIcon className="w-7 h-7" />
        </button>
      </div>
    </header>
  );
}
