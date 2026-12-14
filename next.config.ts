import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 공개 페이지는 Inpock으로 이전. 관리자·API·미디어는 데이터 확인용으로 남긴다.
  // permanent: false — 되돌릴 때 브라우저 캐시에 남지 않게 307 사용
  async redirects() {
    return [
      {
        source: "/((?!admin|api|_next|media).*)",
        destination: "https://link.inpock.co.kr/curly_lettuce",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
