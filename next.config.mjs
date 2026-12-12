/** @type {import('next').NextConfig} */
const imageHost = process.env.MEMORA_IMAGE_HOST?.trim();

const nextConfig = {
  images: {
    remotePatterns: imageHost
      ? [
          {
            protocol: "https",
            hostname: imageHost,
            port: "",
            pathname: "/**",
            search: "",
          },
        ]
      : [],
  },
};

export default nextConfig;
