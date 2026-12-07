"use client";

import { motion } from "framer-motion";
import { Shirt, Heart, Store, MessageCircle, Gift, Sparkles } from "lucide-react";
import { getActiveTheme, isChristmasTheme } from "@/lib/seasonal-theme";

const defaultIcons = [Shirt, MessageCircle, Store, Heart];
const christmasIcons = [Sparkles, Gift, Store, MessageCircle];

export function TrustBar() {
  const theme = getActiveTheme();
  const isChristmas = isChristmasTheme();
  const icons = isChristmas ? christmasIcons : defaultIcons;

  return (
    <section
      className={`border-y border-[var(--brand-border)] py-6 sm:py-7 ${
        isChristmas
          ? "bg-gradient-to-r from-[#FDF7F2] via-[#FAEEE9] to-[#FDF7F2]"
          : "bg-lavender-soft"
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 lg:gap-8">
          {theme.trustBar.items.map((text, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={text}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex items-center gap-3.5"
              >
                <div
                  className={`grid place-items-center w-10 h-10 rounded-full bg-white shrink-0 ${
                    isChristmas
                      ? "shadow-[0_0_0_1px_rgba(212,148,36,0.35)]"
                      : "shadow-[0_0_0_1px_var(--brand-border)]"
                  }`}
                >
                  <Icon
                    size={18}
                    className={
                      isChristmas && idx % 2 === 1 ? "text-[#195638]" : "text-purple"
                    }
                  />
                </div>
                <span className="font-body font-medium text-[14px] sm:text-[15px] leading-snug text-purple-deep">
                  {text}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
