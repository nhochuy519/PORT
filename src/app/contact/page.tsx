import Image from "next/image";
import Banner from "@/components/BannerWithContent.tsx";
const Contact = () => {
  return (
    <div>
      <Banner
        heroTitle={
          <div className="font-lora text-center ">
            <p className="text-3xl leading-[4rem] ">Connect with us</p>
            <p className="text-3xl "> Find out more about what we do</p>
            <p className="text-3xl ">and how we work</p>
          </div>
        }
      />
      <div className="w-full md:flex gap-[15px] mb-25 ">
        <div className="flex-1  md:mb-0 mb-18">
          <div className="relative w-full aspect-[16/9]">
            <Image
              alt="Mountains"
              src="/PortOfficeAkl.png"
              fill
              className="cover"
            />
          </div>
          <div className=" max-w-screen-sm ml-auto mt-15 xl:pl-0 pl-16 ">
            <div className="max-w-[310px]">
              <h3 className="text-2xl">Auckland</h3>
              <p>Level 1</p>
              <div className="mt-8 ">
                <p>476 Mt Eden Road</p>
                <p>Mt Eden Village</p>
                <p>Auckland</p>
              </div>
              <div>
                <p className="mt-8">09 630 9200</p>
                <p className="">studio@portgroup.co.nz</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="relative w-full aspect-[16/9]">
            <Image
              alt="Mountains"
              src="/PortOfficeWlg.png"
              fill
              className="cover"
            />
          </div>
          <div className=" mt-15 xl:pl-0 pl-16">
            <h3 className="text-2xl">Auckland</h3>
            <p>Level 3</p>
            <div className="mt-8">
              <p>56 Victoria Street</p>
              <p> Wellington Central</p>
              <p>Wellington </p>
            </div>
            <div>
              <p className="mt-8">09 630 9200</p>
              <p className="">studio@portgroup.co.nz</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Contact;
