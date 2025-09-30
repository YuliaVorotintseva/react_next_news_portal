import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: `
      @use "sass:color";
      @use "sass:list";
      @use "sass:map";
      @use "sass:math";
      @use "sass:meta";
      @use "sass:selector";
      @use "sass:string";
      @use "src/assets/styles/base/base";
      @use "src/assets/styles/mixins/mixins";
    `,
    includePaths: ["./src/assets/styles", "./styles"],
  },
  experimental: {
    turbo: {
      rules: {
        "*.scss": {
          loaders: ["sass-loader"],
          as: "*.css",
        },
      },
    },
  },
};

export default nextConfig;
