import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["https://fonts.cdnfonts.com"], // thêm domain bạn muốn dùng
  },
  /* config options here */

  turbopack: {
    root: "./", // chỉ định thư mục hiện tại là root
  },
};

export default nextConfig;
