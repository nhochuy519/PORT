"use client";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { IoClose } from "react-icons/io5";

const SideMenu = () => {
  const [menu, setMenu] = useState(false);
  const handleClose = (e: React.MouseEvent<SVGElement>): void => {
    e.preventDefault(); // Ngăn Link chuyển trang
    e.stopPropagation(); // Ngăn bubble
    setMenu(!menu);
  };
  return (
    <div className="relative h-fit">
      <div
        className="relative"
        id="my-anchor-element"
        onClick={() => setMenu((prev) => !prev)}
      >
        <Image alt="menu" src={"/menu.png"} width={22} height={16} />
      </div>
      {menu && (
        <div className="absolute top-10 right-0 w-[9rem] bg-black py-3.5 px-7 flex flex-col gap-[0.6875rem] cursor-pointer">
          <Link href={"/"}>
            <div className="flex justify-between items-center   ">
              <span onClick={() => setMenu((prev) => !prev)}>Home</span>
              <IoClose className="text-xl" onClick={handleClose} />
            </div>
          </Link>

          <Link href={"/service"}>
            <div
              className="flex justify-between items-center  "
              onClick={() => setMenu((prev) => !prev)}
            >
              <span>Our work</span>
            </div>
          </Link>
          <Link href={"/about"}>
            <div
              className="flex justify-between items-center  "
              onClick={() => setMenu((prev) => !prev)}
            >
              <span>About us</span>
            </div>
          </Link>
          <Link href={"/contact"}>
            <div
              className="flex justify-between items-center  "
              onClick={() => setMenu((prev) => !prev)}
            >
              <span>Contact</span>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
};

export default SideMenu;
