/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Turn off strict mode to prevent double-invocation of GSAP ScrollTrigger in local dev
  images: {
    unoptimized: true
  }
};

export default nextConfig;
