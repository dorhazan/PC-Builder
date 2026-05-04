"use client";

import { useI18n } from "@/lib/i18n/context";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-20 text-center text-xs text-muted-foreground">
      <p>{t.footer}</p>
    </footer>
  );
}
