"use client";

import { useEffect, useState } from "react";

const images = [
  "/images/students/student1.jpeg",
  "/images/students/student2.jpeg",
  "/images/students/student3.jpeg",
  "/images/students/student4.jpeg",
];

export default function AuthSlideshow() {
  const [current, setCurrent] = useState(0);
  const [validImages, setValidImages] = useState<string[]>(images);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-surface-muted">
      {validImages.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`Student slide ${index + 1}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
          onError={() => {
            setValidImages((prev) => prev.filter((img) => img !== image));
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-black/10 to-transparent" />
    </div>
  );
}
