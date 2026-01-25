import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  sassOptions: {
    includePaths: [path.join(__dirname, "styles")],
    additionalData: `@use "base/main" as *;`,
  },
};

export default nextConfig;
