/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets `NEXT_DIST=.next-check next build` verify without clobbering a running dev server (same as apps/web).
  distDir: process.env.NEXT_DIST || ".next",
  transpilePackages: ["@apricity/shared"],
  experimental: { inlineCss: true },
  // Old Wix URLs -> new routes, same as apps/web so the cutover keeps every inbound link working.
  async redirects() {
    return [
      { source: "/technology", destination: "/about", permanent: true },
      { source: "/blank-1", destination: "https://matrixtrack20.in/", permanent: true },
      { source: "/blank-2", destination: "/careers", permanent: true },
      { source: "/blank-4", destination: "/", permanent: true },
      { source: "/blank-4-1", destination: "/support-policy", permanent: true },
      { source: "/terms-and-coniditions", destination: "/terms-and-conditions", permanent: true },
    ];
  },
};
export default nextConfig;
