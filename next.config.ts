import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: [
      "img.freepik.com",
      "example.com",
      "static.vecteezy.com",
      "static-01.daraz.com.bd",
      "www.startech.com.bd",
      "mensworld.com.bd",
      "www.ryans.com",
      "cdn.dribbble.com",
      "media.gadgetandgear.com",
      "www.mytheresa.com"
    ],
  },
};

export default nextConfig;
