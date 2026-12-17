/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Car photos use plain <img>, so no config is required today.
  // This allowlist is here in case you switch to next/image later.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};
export default nextConfig;
