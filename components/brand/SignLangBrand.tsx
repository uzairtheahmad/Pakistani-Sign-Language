"use client";

import Lottie from "lottie-react";
import handWave from "./animations/hand_wave.json";

export default function SignLangBrand() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 mb-3">
        <Lottie animationData={handWave} loop />
      </div>

      <h1 className="text-4xl font-bold tracking-tight text-fg">
        SignLang
      </h1>

      <p className="mt-2 text-sm italic text-fg-muted">
        Empowering Communication Beyond Words
      </p>
    </div>
  );
}
