import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./lib/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["@react-three/fiber", "@react-three/drei", "gsap"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "www.pthfurniture.com.au" },
    ],
  },
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  webpack(config) {
    config.module.rules.push({
      test: /\.(glsl|vert|frag)$/,
      type: "asset/source",
    });
    config.module.rules.push({
      test: /\.(gltf|glb|hdr|exr|mp4|webm|ogg)$/,
      type: "asset/resource",
    });
    return config;
  },
};

export default withNextIntl(nextConfig);
