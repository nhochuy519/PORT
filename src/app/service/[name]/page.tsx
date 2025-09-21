"use client";

import Banner from "@/components/BannerWithContent.tsx";
import { useParams } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import KiwiService from "@/components/Services/KiwiService";
import KineticService from "@/components/Services/Kninetic";
import WellingtonService from "@/components/Services/Wellington";
import NZTService from "@/components/Services/NZTservice";
import ATService from "@/components/Services/ATservice";
import TeKawanatanga from "@/components/Tekawanatanga";
const ServiceDetail = () => {
  const params = useParams();
  console.log(params.name);
  return (
    <div>
      <KineticService />
    </div>
  );
};
export default ServiceDetail;
