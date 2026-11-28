"use client";

import { createContext, useContext, useState } from "react";

type IntroCtx = { ready: boolean; setReady: (v: boolean) => void };

const IntroContext = createContext<IntroCtx>({ ready: true, setReady: () => {} });

export const useIntro = () => useContext(IntroContext);

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  return <IntroContext.Provider value={{ ready, setReady }}>{children}</IntroContext.Provider>;
}
