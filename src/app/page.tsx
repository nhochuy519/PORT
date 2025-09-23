import SliderCard from "@/components/SliderCard";
import Image from "next/image";
import Banner from "@/components/BannerWithContent.tsx";
export default function Home() {
  return (
    <div>
      <Banner
        heroTitle={
          <p className=" font-lora text-center leading-11 text-3xl">
            We build quality stories that connect people{" "}
            <br className="hidden md:block" /> and empower our clients to
            achieve meaningful goals.
          </p>
        }
        videoUrl=""
      />
      <div className="w-full  ">
        <div className="max-w-[80.5rem] mx-auto  w-full px-0   ">
          <div className="font-lora max-w-[613px] text-2xl mt-26 mb-15">
            <h3 className=" md:text-2xl text-lg md:text-left text-center  px-6 sm:px-4 ">
              At PORT, we create, plan, manage, and measure brand strategy and
              creative design to elevate your brand. Our approach covers every
              step of the journey.
            </h3>
          </div>
          <div className="md:px-4 px-16 slider">
            <SliderCard />
          </div>
          <div className="flex justify-end w-full mt-10 mb-8 px-16 brands">
            <Image src={"/Brands.png"} alt="brands" width={854} height={838} />
          </div>
        </div>
      </div>
    </div>
  );
}
