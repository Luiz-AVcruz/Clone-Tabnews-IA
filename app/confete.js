"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function atualizarTamanho() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, []);

  if (!tamanho) return null;

  return (
    <Confetti
      {...tamanho}
      aria-hidden="true"
      recycle={false}
      numberOfPieces={150}
      tweenDuration={600}
      style={{ position: "fixed", pointerEvents: "none" }}
    />
  );
}
