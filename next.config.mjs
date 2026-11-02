// Product, category and slider images are served by the ERP API host.
const apiImageHosts = [
  { protocol: "https", hostname: "api.erp17.com", pathname: "/**" },
  { protocol: "https", hostname: "**.erp17.com", pathname: "/**" },
  { protocol: "http", hostname: "localhost", pathname: "/**" },
  { protocol: "http", hostname: "127.0.0.1", pathname: "/**" },
];
if (process.env.API_URL) {
  try {
    const { protocol, hostname } = new URL(process.env.API_URL);
    apiImageHosts.push({ protocol: protocol.replace(":", ""), hostname, pathname: "/**" });
  } catch {
    /* invalid API_URL: the defaults above still apply */
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/**",
      },
      ...apiImageHosts,
    ],
    // A local ERP (localhost API) serves images from a private address.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
  },
};

export default nextConfig;
