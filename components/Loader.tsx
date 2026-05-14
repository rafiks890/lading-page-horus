"use client";

import { useEffect, useState } from "react";
import HorusMark from "./HorusMark";

export default function Loader() {
  const [count, setCount] = useState(3);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (count <= 0) {
      const t = setTimeout(() => setDone(true), 600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCount((c) => c - 1), 700);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-ink transition-transform duration-1000 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        done ? "-translate-y-full" : ""
      }`}
    >
      <div className="flex flex-col items-center gap-8">
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest2 text-bone/60">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-orange" />
          carregando
        </div>
        <HorusMark className="h-20 w-20 holo-outline" />
        <div className="title-display headline-glow text-[18vw] leading-none md:text-[12vw]">
          {count > 0 ? count : <span className="brush-horus text-[60%]">horus</span>}
        </div>
        <div className="text-[10px] uppercase tracking-widest2 text-bone/50">
          vídeos · marketing digital
        </div>
      </div>
    </div>
  );
}
