"use client";

import React from "react";
import Video from "../VideoPlayer";
import Image from "next/image";

import { useRouter } from "next/navigation";

const Banner = ({
  videoUrl,
  heroTitle,
  brand,
  logoService,
  hasGradientBottom = true, // 👈 mặc định true
}: {
  videoUrl?: string;
  heroTitle?: React.ReactNode;
  brand?: boolean;
  logoService?: string;
  hasGradientBottom?: boolean;
}) => {
  const router = useRouter();
  const handleClick = () => {
    router.back();
  };
  return (
    <div
      className={`relative w-full h-fit ${
        hasGradientBottom
          ? "before:content-[''] before:absolute before:bottom-0 before:right-0 before:left-0 before:h-[239px] before:bg-gradient-to-t before:from-[var(--from-black)] before:to-[var(--to-black)] before:z-10"
          : ""
      }`}
    >
      <Video pathVideo={videoUrl} />

      <div className="absolute bottom-0 left-0 right-0 top-0 z-30 text-white 2xl:px-0 px-4 title-video flex items-center justify-center">
        <div className="h-full max-w-[80.5rem] w-full flex flex-col justify-between">
          <div>
            {brand && (
              <div className="mt-[8.125rem] flex items-center justify-between cursor-pointer">
                <Image
                  width={200}
                  height={100}
                  className="h-auto w-auto"
                  src={logoService ?? ""}
                  alt=""
                />
                <div>
                  {" "}
                  <Image
                    onClick={() => handleClick()}
                    width={40}
                    height={40}
                    className="h-auto w-auto"
                    src={"/icon.png"}
                    alt=""
                  />
                </div>
              </div>
            )}
          </div>

          <div className="text-center mb-[3.75rem] md:text-3xl text-[1.75rem] [@media(max-width:430px)]:text-2xl  ">
            {heroTitle}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
