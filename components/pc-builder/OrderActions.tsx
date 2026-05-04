"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/lib/i18n/context";
import { IL_RETAILERS } from "@/lib/data/vendors";
import { buildToText, buildToWhatsAppText } from "@/lib/buildText";
import type { Recommendation } from "@/types/pc";
import {
  Copy,
  Check,
  Mail,
  MessageCircle,
  Share2,
  Store,
  ExternalLink,
} from "lucide-react";

export function OrderActions({ rec }: { rec: Recommendation }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState<string | null>(null);

  const buildText = buildToText(rec);
  const whatsappText = buildToWhatsAppText(rec);

  const flash = (token: string) => {
    setCopied(token);
    window.setTimeout(() => setCopied((c) => (c === token ? null : c)), 2000);
  };

  const copyBuild = async () => {
    try {
      await navigator.clipboard.writeText(buildText);
      flash("clipboard");
    } catch {
      // ignore - older browsers
    }
  };

  const emailBuild = () => {
    const subject = encodeURIComponent("PC build inquiry");
    const body = encodeURIComponent(buildText);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const whatsappTMS = () => {
    const tms = IL_RETAILERS.find((r) => r.id === "tms");
    if (!tms?.whatsapp) return;
    const url = `https://wa.me/${tms.whatsapp}?text=${encodeURIComponent(whatsappText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const shareBuild = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "My PC build",
          text: buildText,
        });
      } catch {
        // user cancelled
      }
    } else {
      copyBuild();
    }
  };

  const openRetailer = async (retailerId: string, contactUrl: string) => {
    try {
      await navigator.clipboard.writeText(buildText);
      flash(`retailer-${retailerId}`);
    } catch {
      // ignore
    }
    window.open(contactUrl, "_blank", "noopener,noreferrer");
  };

  const tms = IL_RETAILERS.find((r) => r.id === "tms");
  const otherRetailers = IL_RETAILERS.filter((r) => r.id !== "tms");

  return (
    <Card className="p-5 sm:p-6 space-y-5 border-orange-500/30 bg-gradient-to-br from-background to-orange-500/5">
      <div className="flex items-center gap-2">
        <Store className="size-5 text-orange-500" />
        <h3 className="text-base sm:text-lg font-semibold">{t.getThisBuild}</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <Button variant="outline" onClick={copyBuild} className="justify-start">
          {copied === "clipboard" ? (
            <>
              <Check className="size-4 me-2 text-emerald-500" />
              {t.copied}
            </>
          ) : (
            <>
              <Copy className="size-4 me-2" />
              {t.copyBuild}
            </>
          )}
        </Button>

        <Button variant="outline" onClick={emailBuild} className="justify-start">
          <Mail className="size-4 me-2" />
          {t.emailBuild}
        </Button>

        <Button variant="outline" onClick={shareBuild} className="justify-start">
          <Share2 className="size-4 me-2" />
          {t.shareBuild}
        </Button>

        {tms?.whatsapp && (
          <Button
            onClick={whatsappTMS}
            className="justify-start bg-emerald-500 hover:bg-emerald-600 text-white"
          >
            <MessageCircle className="size-4 me-2" />
            {t.whatsappAction} TMS
          </Button>
        )}
      </div>

      <div className="space-y-2 pt-2 border-t border-border/50">
        <div className="text-xs text-muted-foreground">{t.contactRetailer}</div>
        <div className="flex flex-wrap gap-2">
          {otherRetailers.map((r) => (
            <button
              key={r.id}
              onClick={() => openRetailer(r.id, r.contactUrl)}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium hover:bg-orange-500/10 hover:border-orange-500/50 transition-colors"
            >
              {r.name}
              {copied === `retailer-${r.id}` ? (
                <Check className="size-3 text-emerald-500" />
              ) : (
                <ExternalLink className="size-3" />
              )}
            </button>
          ))}
        </div>
        <div className="text-[11px] text-muted-foreground/80 italic">
          {t.retailerNote}
        </div>
      </div>
    </Card>
  );
}
