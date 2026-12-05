import type { NextConfig } from "next";
import { site } from "./constants/site";

const nextConfig: NextConfig = {
  // The resume lives as a PDF; keep /resume working for old links and bookmarks.
  async redirects() {
    return [{ source: "/resume", destination: site.resumePdf, permanent: false }];
  },
};

export default nextConfig;
