"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { ScrollToTopButton } from "@/components/scroll-to-top-button";

interface ClientLayoutProps {
  children: ReactNode;
}

export function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster />
      <ScrollToTopButton />
    </MotionConfig>
  );
}
