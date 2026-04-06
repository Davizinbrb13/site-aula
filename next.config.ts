import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Skill next-cache-components: no Next 16 usamos `cacheComponents`
  // no lugar do antigo `experimental.ppr`.
  cacheComponents: true,
};

export default nextConfig;
