"use client";

import { IntroProvider } from "./Intro";
import { LightboxProvider } from "./Lightbox";
import { SmoothScroll } from "./SmoothScroll";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <IntroProvider>
        <LightboxProvider>{children}</LightboxProvider>
      </IntroProvider>
    </SmoothScroll>
  );
}
