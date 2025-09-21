import Image from "next/image";

const Footer = () => {
  return (
    // <div className="w-full h-fit  bg-[var(--black)]  2xl:px-0 px-4 pt-15 pb-17  ">
    //   <div className="max-w-screen-xl mx-auto w-full   text-white">
    //     <div>
    //       <p className="lg:text-3xl text-2xl">CONNECT WITH US</p>
    //       <p className="lg:text-xl text-sm mt-4">
    //         FIND OUT WHAT WE CAN DO FOR YOU
    //       </p>
    //     </div>
    //     <div className="w-full lg:flex items-center justify-between mt-16 lg:pb-33  lg:gap-0  bg-red-500   ">
    //       <div className="lg:mt-0 mb-6">
    //         <p className="lg:text-3xl text-2xl ">AUCKLAND</p>
    //         <p className="lg:text-xl text-sm mt-4">LEVEL 1, 476 MT EDEN RD</p>
    //       </div>
    //       <div className="lg:mt-0 mb-6">
    //         <p className="lg:text-3xl text-2xl">WELLINGTON</p>
    //         <p className="lg:text-xl text-sm mt-4">
    //           LEVEL 3, 56 VICTORIA STREET
    //         </p>
    //       </div>
    //       <div className="lg:mt-0 mb-6 lg:block flex items-center w-full justify-between">
    //         <div className="relative lg:w-[55px] lg:h-[53px] w-9 h-9 lg:order-1 order-2">
    //           <Image alt="Linkedin" src="/LinkedIn.png" fill />
    //         </div>
    //         <p className="lg:text-xl  text-2xl  lg:order-2 order-1">
    //           FOLLOW US ON LINKEDIN
    //         </p>
    //       </div>
    //     </div>
    //   </div>lg:py-19 px-18 pt-15 pb-17
    // </div>
    <footer className="  w-full h-fit  bg-[var(--black)] lg:py-19 px-18 pt-15 pb-17 footer ">
      <div className="max-w-screen-xl mx-auto w-full   text-white">
        <div>
          <p className="lg:text-3xl text-xl">CONNECT WITH US</p>
          <p className="lg:text-xl text-sm mt-4">
            FIND OUT WHAT WE CAN DO FOR YOU
          </p>
        </div>
        <div className="w-full items-end  justify-between mt-16 lg:pb-33 lg:flex">
          <div className="mb-8 lg:m-0">
            <p className="lg:text-3xl text-xl">AUCKLAND</p>
            <p className="lg:text-xl text-sm mt-4">LEVEL 1, 476 MT EDEN RD</p>
          </div>
          <div className="mb-8 lg:m-0">
            <p className="lg:text-3xl text-xl">WELLINGTON</p>
            <p className="lg:text-xl text-sm mt-4">
              LEVEL 3, 56 VICTORIA STREET
            </p>
          </div>
          <div className="lg:block flex items-center justify-between mb-8 lg:m-0 gap-5">
            <div className="relative lg:w-[55px] lg:h-[53px] w-[39px] h-[39px] lg:order-1 order-2 ">
              <Image
                alt="Linkedin"
                src="/LinkedIn.png"
                fill
                objectFit="contain"
              />
            </div>
            <p className="text-xl lg:mt-4 lg:order-2 order-1 shirk-0">
              FOLLOW US ON LINKEDIN
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
