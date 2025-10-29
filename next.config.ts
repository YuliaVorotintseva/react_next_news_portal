import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: (
      content: string,
      loaderContext: { resourcePath: string },
    ) => {
      const { resourcePath } = loaderContext;

      if (resourcePath.includes("/assets/")) {
        return content;
      }

      return `
          @use "packages/ui-kit/src/assets/styles/mixins/mixins";
          
          ${content}
        `;
    },
  },
};

export default nextConfig;
