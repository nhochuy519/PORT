"use client";

import Banner from "@/components/BannerWithContent.tsx";
import { useParams } from "next/navigation";

import KiwiService from "@/components/Services/KiwiService";
import KineticService from "@/components/Services/Kninetic";
import WellingtonService from "@/components/Services/Wellington";
import NZTService from "@/components/Services/NZTservice";
import ATService from "@/components/Services/ATservice";
import TeKawanatangaService from "@/components/Tekawanatanga";
const ServiceDetail = () => {
  const params = useParams();
  console.log(params.name);
  return (
    <div>
      <WellingtonService />
    </div>
  );
};
export default ServiceDetail;
