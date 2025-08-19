// next-pwa.d.ts
declare module "next-pwa" {
  import { NextConfig } from "next";

  interface PWAOptions {
    dest?: string;
    disable?: boolean;
    register?: boolean;
    skipWaiting?: boolean;
    buildExcludes?: string[];
    [key: string]: any; // allow extra options
  }

  function withPWA(options?: PWAOptions): (nextConfig: NextConfig) => NextConfig;
  export default withPWA;
}
