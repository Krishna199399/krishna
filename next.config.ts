import type { NextConfig } from "next";

// Static export to ./out.
// - `npm run build`: clean URLs (/identification-on-new-business-opportunity/) for a normal host (Vercel, Netlify, any web server).
// - `npm run package:static` (NEXT_PUBLIC_FLAT=1): flat sibling .html files with relative paths, portable to any folder.
const flat = process.env.NEXT_PUBLIC_FLAT === "1";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(flat ? { assetPrefix: "./", trailingSlash: false } : { trailingSlash: true }),
};

export default nextConfig;
