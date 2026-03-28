"use client";

import { useDynamicFavicon } from "@/hooks/use-dynamic-favicon";
import React from "react";

export function DynamicFaviconProvider({
                                         children,
                                       }: {
  children: React.ReactNode;
}) {
  useDynamicFavicon();
  return <>{children}</>;
}
