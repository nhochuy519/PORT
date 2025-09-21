import Banner from "@/components/BannerWithContent.tsx";
import Card from "@/components/Card";
import Link from "next/link";
const Service = () => {
  return (
    <div>
      <Banner
        heroTitle={
          <div className="min-w-[21rem]">
            <h3 className="md:text-[2.125rem] text-[1.75rem]  font-extralight leading-[50px]">
              BRAND DEVELOPMENT
            </h3>
            <p className="font-lora md:text-3xl text-2xl">
              It’s one of your most valuable assets and worth every investment.
            </p>
          </div>
        }
        videoUrl="/videos/BrandDevelopment.mp4"
      />
      <div className="w-full  ">
        <div className="max-w-screen-xl mx-auto  w-full md:px-8 ">
          <div className="font-lora max-w-[700px] text-2xl mt-26 mb-15">
            <h3 className=" md:text-2xl text-lg md:text-left text-center px-6 md:px-0  leading-[1.875rem]">
              We specialise in crafting and curating exceptional brands,
              including identity design, logos, brand guidelines, icons,
              infographics, and collateral – ensuring your brand remains
              impactful and unforgettable.
            </h3>
          </div>
          <div className=" w-full  flex justify-end  ">
            <div className="max-w-[963px] ">
              <div className=" grid grid-cols-1  lg:grid-cols-3 sm:gap-[0.9375rem] gap-9 w-full ">
                <Link
                  href={"/service/123"}
                  className="w-full flex justify-center md:justify-end"
                >
                  <Card img="/kiwi.png" title="Kiwi Wonder Tours" />
                </Link>

                <Link
                  href={"/service/123"}
                  className="w-full flex justify-center md:justify-end"
                >
                  <Card img="/chasnz.png" title="CHASNZ" />
                </Link>
                <Link
                  href={"/service/123"}
                  className="w-full flex justify-center md:col-start-2 lg:col-start-3"
                >
                  <Card img="/well.png" title="The Well Foundation" />
                </Link>
              </div>
              <div className=" my-25 font-lora md:p-0 px-16 ;">
                <h3 className="md:text-3xl text-2xl leading">
                  “Port Group has never been a distant supplier… they’ve been a
                  genuine partner, walking alongside us through brand evolution,
                  development, and ongoing maintenance.”
                </h3>
                <div className="md:text-2xl mt-10 text-xl">
                  <p>Russell Turnbull</p>
                  <p>Director Marketing and Communications</p>
                  <p>Kinetic Group NZ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Service;
