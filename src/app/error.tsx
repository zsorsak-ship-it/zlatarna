"use client";
// src/app/error.tsx
import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <p className="font-cormorant text-8xl text-stone-100 font-light leading-none mb-0 select-none">!</p>
        <div className="-mt-4 relative z-10">
          <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-3">Napaka</p>
          <h2 className="heading-serif text-3xl text-stone-800 mb-3">
            Prišlo je do napake
          </h2>
          <p className="font-jost text-sm text-stone-500 mb-8">
            Prosimo, poskusite znova ali se obrnite na nas.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={reset}
              className="btn-primary"
            >
              Poskusi znova
            </button>
            <Link href="/" className="btn-secondary">
              Domov
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
