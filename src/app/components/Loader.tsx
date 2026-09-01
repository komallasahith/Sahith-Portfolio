import { useEffect, useState } from "react";

interface LoaderProps {
  onComplete?: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isGone, setIsGone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsFading(true);
          setTimeout(() => {
            setIsGone(true);
            onComplete?.();
          }, 250);
          return 100;
        }
        return prev + 10;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (isGone) return null;

  const totalTicks = 12;
  const activeTicks = Math.round((progress / 100) * totalTicks);

  return (
    <div
      className={`fixed inset-0 flex flex-col items-center justify-center bg-[#f5f5f0] z-[99999] transition-opacity duration-300 ease-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center px-6">
        {/* Radial Hyphens Loading Spinner */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-6 flex items-center justify-center">
          {Array.from({ length: totalTicks }).map((_, i) => {
            const angle = (i * 360) / totalTicks;
            const isActive = i < activeTicks;
            return (
              <div
                key={i}
                className="absolute w-1 h-3 rounded-full transition-colors duration-100"
                style={{
                  transform: `rotate(${angle}deg) translateY(-30px)`,
                  transformOrigin: 'center center',
                  backgroundColor: isActive ? '#171717' : '#d4d4d4',
                }}
              />
            );
          })}
          {/* Centered Percentage */}
          <span
            className="text-xs font-bold font-mono text-neutral-800"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {progress}%
          </span>
        </div>

        {/* Title */}
        <h1
          className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          Sahith&apos;s Portfolio
        </h1>
      </div>
    </div>
  );
}