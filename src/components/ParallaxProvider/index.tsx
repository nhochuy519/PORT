"use client";
import { ParallaxProvider, Parallax } from "react-scroll-parallax";

const ParallaxWrapper = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <ParallaxProvider>{children}</ParallaxProvider>;
};
export default ParallaxWrapper;
