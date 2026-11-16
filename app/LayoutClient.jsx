"use client";

import React from "react";
import dynamic from "next/dynamic";
import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";
import FloatingWidgets from "../components/ui/FloatingWidgets";
import CookieConsent from "../components/ui/CookieConsent";
import {
  DownloadAppProvider,
  useDownloadApp
} from "../context/DownloadAppContext";

// Defer heavy client-side modal hydration
const FracspaceAppModal = dynamic(
  () => import("../components/ui/FracspaceAppModal"),
  {
    ssr: false
  }
);

function LayoutContent({ children }) {
  const { isOpen } = useDownloadApp();

  return (
    <>
      <Navbar />
      <div className="pt-[74px] w-full min-h-screen flex flex-col">
        {children}
      </div>

      {isOpen && <FracspaceAppModal />}

      <FloatingWidgets />

      <CookieConsent />

      <Footer />
    </>
  );
}

export default function LayoutClient({ children }) {
  return (
    <DownloadAppProvider>
      <LayoutContent>{children}</LayoutContent>
    </DownloadAppProvider>
  );
}
