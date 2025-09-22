"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import { Parallax } from "react-scroll-parallax";

function srcset(image: string, size: number, rows = 1, cols = 1) {
  return {
    src: `${image}?w=${size * cols}&h=${size * rows}&fit=crop&auto=format`,
    srcSet: `${image}?w=${size * cols}&h=${
      size * rows
    }&fit=crop&auto=format&dpr=2 2x`,
  };
}

const services = [
  "Brand Strategy",
  "Brand Identity",
  "Visual Identity",
  "Campaign Creation",
  "Direct Marketing",
  "Illustration",
  "Copywriting",
  "Translation",
  "Digital Design",
  "Storyboarding",
  "Motion Graphics",
  "Video & Film",
  "Publication",
  "Printed Collateral",
  "Print Management",
  "Livery Design",
  "Merchandise",
  "Media Planning & Buying",
  "Installation",
  "Web Development",
];

const ArticleCard = ({
  title,
  content,
  images = [],
  showServices = false,
  logoService,
  aspect,
}: {
  title?: React.ReactNode;
  content?: React.ReactNode;
  images?: { img?: string; rows?: number; cols?: number }[];
  showServices?: boolean;
  logoService?: string;
  aspect?: string;
}) => {
  const [isMounted, setIsMounted] = useState(false);

  // Chỉ render component trên client sau khi mount
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // // Tránh render ImageList trên server
  if (!isMounted) {
    return (
      <div className="w-full mt-[6.875rem]">
        <div className="max-w-screen-xl w-full mx-auto lg:flex ld:mb-[3.8125rem] mb-[2.75rem] px-4 gap-[2.5rem]">
          {/* Skeleton loading hoặc nội dung cơ bản */}
          <div className="basis-1/3 mb-[1.125rem]">
            <h3 className="lg:text-[2.125rem] text-[1.75rem]">
              {title || "123"}
            </h3>
          </div>
          <div className="basis-2/3 text-2xl leading-[1.875rem] lg:text-2xl text-[1.125rem]">
            {content}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mt-[6.875rem]">
      <div className="max-w-screen-xl w-full mx-auto lg:flex ld:mb-[3.8125rem] mb-[2.75rem] px-4 gap-[2.5rem]">
        <div className="basis-1/3 mb-[1.125rem]">
          <h3 className="lg:text-[2.125rem] text-[1.75rem]">{title || ""}</h3>
        </div>

        <div className="basis-2/3 text-2xl leading-[1.875rem] lg:text-2xl text-[1.125rem]">
          {content || (
            <div>
              <p></p>
            </div>
          )}
        </div>
      </div>

      <div className="relative w-full h-fit  overflow-hidden ">
        <Parallax translateY={[-5, 5]} scale={[1, 1.05]} speed={-20}>
          <div className={`flex w-full flex-wrap ${aspect}`}>
            {images.map((item, index) => (
              <Image
                key={index}
                src={item.img as string}
                alt=""
                width={1200}
                height={800}
                className={`object-cover h-auto   ${
                  images.length > 1 ? "flex-1" : "w-full"
                }`}
              />
            ))}
          </div>
        </Parallax>

        {showServices && (
          <div className="absolute top-0 bottom-0 w-[23.61%] bg-[var(--nav-color)]">
            <div className="w-full h-full flex items-center justify-center">
              <div className="flex flex-col">
                <div className="relative w-full max-w-[200px] aspect-[2/1] mb-[clamp(5px,5vw,4.8125rem)]">
                  <Image
                    src={logoService as string}
                    alt="Logo"
                    fill
                    className="object-contain"
                  />
                </div>

                <div className="text-white">
                  {services.map((item, index) => (
                    <p
                      key={index}
                      className="text-[clamp(5px,1vw,24px)] leading-[clamp(5px,2vw,24px)]"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticleCard;
