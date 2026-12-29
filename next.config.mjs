/** @type {import('next').NextConfig} */
const nextConfig = {
  // Kunci root ke folder project ini. Tanpa ini, Next.js bisa salah menebak root
  // karena ada package-lock.json lain di C:\Users\YOSIA AMADEUS.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
