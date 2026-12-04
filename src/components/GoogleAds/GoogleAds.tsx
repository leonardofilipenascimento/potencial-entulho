"use client";

import { useEffect } from "react";
import Script from "next/script";
import { sendGAEvent } from "@next/third-parties/google";

const GOOGLE_ADS_ID = "AW-796184294";
const CONVERSION_SEND_TO = "AW-796184294/oUz6CKnjo7odEOad0_sC";

/**
 * Google Ads: adiciona o ID do Ads à tag do Google já carregada pelo
 * <GoogleAnalytics /> e registra uma conversão a cada clique em um link
 * do WhatsApp (o site não tem página de "obrigado"; o clique no WhatsApp
 * é a conversão). Deve ser renderizado depois de <GoogleAnalytics />.
 */
export default function GoogleAds() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href*="wa.me"], a[href*="whatsapp.com"]');
      if (!link) return;
      sendGAEvent("event", "conversion", { send_to: CONVERSION_SEND_TO });
    }

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return (
    <Script id="google-ads-config">
      {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('config', '${GOOGLE_ADS_ID}');`}
    </Script>
  );
}
