"use client";

import { useEffect, useState } from "react";

const newsItems = [
  "Supreme Court to hear Article 370 review petitions on Dec 15.",
  "New guidelines issued for Digital Personal Data Protection Act compliance.",
  "High Court upholds validity of local reservation laws.",
  "SEBI introduces stricter norms for AIFs to ensure transparency.",
  "Parliament passes new Criminal Law Bills replacing IPC, CrPC, and Evidence Act.",
];

export default function NewsTicker() {
  return (
    <div className="bg-zinc-950 border-b border-zinc-800 h-10 flex items-center overflow-hidden relative z-40">
      <div className="bg-yellow-600/90 text-black px-4 h-full flex items-center font-bold text-xs uppercase tracking-wider relative z-10 shrink-0">
        Breaking News
      </div>
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {newsItems.map((item, index) => (
            <span key={index} className="mx-8 text-sm text-zinc-300 font-medium flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-3"></span>
              {item}
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {newsItems.map((item, index) => (
            <span key={`dup-${index}`} className="mx-8 text-sm text-zinc-300 font-medium flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-3"></span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
