"use client";

import Lottie from "lottie-react";
import handWave from "./animations/hand_wave.json";

export default function SignLangBrand() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="h-14 w-14">
        <Lottie animationData={handWave} loop />
      </div>

      <h1 className="mt-2 text-3xl">Pakistan Sign Lang</h1>

      <p className="muted mt-2 text-sm">
        Learn Pakistan Sign Language at your own pace
      </p>
    </div>
  );
}
