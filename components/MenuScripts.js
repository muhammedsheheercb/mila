"use client";
import { useState } from "react";
import Script from "next/script";

export default function MenuScripts() {
  const [dataReady, setDataReady] = useState(false);
  return (
    <>
      <Script
        src="/scripts/menu-data.js"
        strategy="afterInteractive"
        onReady={() => setDataReady(true)}
      />
      {dataReady && <Script src="/scripts/menu.js" strategy="afterInteractive" />}
    </>
  );
}
