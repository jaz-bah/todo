"use client";
import React from "react";
import Providers from "./Providers";
import Header from "./Header";
import { usePathname } from "next/navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <Providers>
      {pathname !== "/signin" && pathname !== "/signup" && <Header />}
      {children}
    </Providers>
  );
}
