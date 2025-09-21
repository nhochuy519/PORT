import Link from "next/link";
import Image from "next/image";
import SideMenu from "../SideMenu";
const Header = () => {
  return (
    <header
      className={` w-full flex justify-center    fixed top-0 z-50   bg-[var(--nav-color)] text-[var(--white)]  items-center 
      2xl:px-0 px-4 md:h-[6.25rem] h-15
    `}
    >
      <div
        className={`flex  items-center  max-w-screen-xl  justify-between w-full   `}
      >
        <Link
          href={"/"}
          className="font-bold w-fit md:text-3xl mr-16 text-2xl outline-none tracking-[0.46px]"
        >
          PORT
        </Link>
        <nav className="flex-1 flex hidden lg:flex mr-10 ">
          <Link
            className="w-fit w-[145px] h-[22px] flex items-center px-12 shrink-0 outline-none "
            href={"/"}
          >
            HOME
          </Link>
          <Link
            className="w-fit h-[22px] flex items-center px-12 shrink-0 outline-none"
            href={"/service"}
          >
            OUR WORK
          </Link>
          <Link
            className="w-fit h-[22px] flex items-center px-12 shrink-0 outline-none "
            href={"/about"}
          >
            ABOUT US
          </Link>
        </nav>
        <Link href={"/contact"}>
          <div
            className="cursor-pointer hidden lg:inline border-[2px] border-[var(--white)]  px-[1.6rem] py-[0.2rem]  text-base rounded-[50px] ml-2 
            hover:bg-white hover:text-[var(--black)]  transition duration-300 ease-in-out
        "
          >
            CONTACT
          </div>
        </Link>

        <div className="lg:hidden inline">
          <SideMenu />
        </div>
      </div>
    </header>
  );
};
export default Header;
