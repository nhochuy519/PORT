import Image from "next/image";
import Link from "next/link";
const Footer = () => {
  return (
    <footer className="  w-full h-fit  bg-[var(--black)] lg:py-19 px-18 pt-15 pb-17 footer ">
      <div className="max-w-[80.5rem] mx-auto w-full   text-white px-4">
        <div>
          <p className="md:text-3xl text-xl">CONNECT WITH US</p>
          <p className="md:text-xl text-sm md:mt-4 mt-[7px] ">
            FIND OUT WHAT WE CAN DO FOR YOU
          </p>
        </div>
        <div className="w-full items-end  justify-between md:mt-[3.93755rem] mt-[2.125rem] mt lg:pb-33 lg:flex">
          <div className="mb-8 lg:m-0 mt-[2.025rem]">
            <p className="md:text-3xl text-xl">AUCKLAND</p>
            <p className="md:text-xl text-sm md:mt-[1.325rem] mt-1">
              LEVEL 1, 476 MT EDEN RD
            </p>
          </div>
          <div className="mb-8 lg:m-0 mt-[2.025rem]">
            <p className="md:text-3xl text-xl">WELLINGTON</p>
            <p className="md:text-xl text-sm md:mt-[1.325rem] mt-1">
              LEVEL 3, 56 VICTORIA STREET
            </p>
          </div>
          <div className="md:block flex items-center justify-between mb-8 md:m-0 gap-5 mt-[2.025rem]">
            {" "}
            <div className="relative lg:w-[55px] lg:h-[53px] w-[2.485625rem] h-[2.485625rem] lg:order-1 order-2 ">
              <Link href={"https://www.linkedin.com/"} target="_blank">
                <Image
                  alt="Linkedin"
                  src="/LinkedIn.png"
                  fill
                  objectFit="contain"
                />
              </Link>
            </div>
            <p className="text-xl md:mt-[1.325rem] mt-1 lg:order-2 order-1 shirk-0">
              FOLLOW US ON LINKEDIN
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
