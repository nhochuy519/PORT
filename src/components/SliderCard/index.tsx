"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper/modules";
import Card from "../Card";

const cards = [
  "/KWT - 1080x1080px - Social Media Ad-High-Quality.png",
  "/UNbook.png",
  "/Slide-1.png",
  "/Slide-1.png",
  "/Slide-1.png",
];

const SliderCard = () => {
  const [progress, setProgress] = useState(0); // Giá trị từ 0 đến 1

  return (
    <div>
      <div className="w-full">
        <div
          className="w-full overflow-visible"
          style={{ clipPath: "inset(0px -100vw 0px 0px)" }}
        >
          <Swiper
            slidesPerView={"auto"}
            spaceBetween={17}
            pagination={false}
            modules={[Pagination]}
            className="mySwiper w-full !overflow-visible"
            onProgress={(swiper, progress) => {
              const safeProgress = Math.max(0, Math.min(1, progress)); // giới hạn 0 → 1
              setProgress(safeProgress);
            }}
          >
            {cards.map((item, index) => (
              <SwiperSlide key={index} className="!w-auto">
                <Card img={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Thanh progress */}
      <div className="relative w-full h-[10px] rounded-full overflow-hidden mx-auto mt-4 flex items-center">
        {/* Khung viền */}
        <div className="absolute w-full  border border-black rounded-full"></div>

        {/* Thanh progress */}
        <div
          className="absolute left-0 top-0 h-full bg-[var(--progressbar)] rounded-full transition-all duration-500 ease-out"
          style={{
            width: progress >= 0.9 ? "100%" : `${progress * 100}%`,
          }}
        ></div>
      </div>
    </div>
  );
};

export default SliderCard;
