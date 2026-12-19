import { useEffect, useRef } from "react";

export interface CartFlight {
  id: number;
  imageSrc: string;
  productName: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

interface CartFlyOverlayProps {
  flights: CartFlight[];
  onFlightComplete: (id: number) => void;
}

const THUMB_SIZE = 56;
const HALF_THUMB = THUMB_SIZE / 2;

export function CartFlyOverlay({ flights, onFlightComplete }: CartFlyOverlayProps) {
  if (flights.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden" aria-hidden="true">
      {flights.map((flight) => (
        <CartFlyThumb key={flight.id} flight={flight} onComplete={onFlightComplete} />
      ))}
    </div>
  );
}

function CartFlyThumb({
  flight,
  onComplete,
}: {
  flight: CartFlight;
  onComplete: (id: number) => void;
}) {
  const elRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onComplete(flight.id);
    };

    if (!el || typeof el.animate !== "function") {
      finish();
      return;
    }

    const { startX, startY, endX, endY } = flight;
    const dx = endX - startX;
    const dy = endY - startY;
    const dist = Math.hypot(dx, dy);
    const arcLift = Math.min(180, Math.max(64, dist * 0.28));
    const ctrlX = (startX + endX) / 2;
    const ctrlY = Math.max(24, Math.min(startY, endY) - arcLift);
    const dir = dx >= 0 ? 1 : -1;

    const steps = 14;
    const keyframes: Keyframe[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const omt = 1 - t;
      const x = omt * omt * startX + 2 * omt * t * ctrlX + t * t * endX - HALF_THUMB;
      const y = omt * omt * startY + 2 * omt * t * ctrlY + t * t * endY - HALF_THUMB;
      const scale = 1.04 - 0.72 * Math.pow(t, 1.15);
      const rotate = Math.sin(t * Math.PI) * 12 * dir;
      const opacity = t < 0.78 ? 1 : Math.max(0.12, 1 - ((t - 0.78) / 0.22) * 0.88);
      keyframes.push({
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale3d(${scale.toFixed(3)}, ${scale.toFixed(3)}, 1) rotate(${rotate.toFixed(1)}deg)`,
        opacity,
        offset: t,
      });
    }

    const duration = Math.round(Math.min(680, Math.max(450, 400 + dist * 0.22)));
    const animation = el.animate(keyframes, {
      duration,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    });

    animation.onfinish = finish;
    animation.oncancel = finish;
    const safetyTimer = window.setTimeout(finish, duration + 140);

    return () => {
      window.clearTimeout(safetyTimer);
      animation.onfinish = null;
      animation.oncancel = null;
      animation.cancel();
    };
  }, [flight, onComplete]);

  return (
    <div
      ref={elRef}
      style={{
        width: THUMB_SIZE,
        height: THUMB_SIZE,
        transform: `translate3d(${flight.startX - HALF_THUMB}px, ${flight.startY - HALF_THUMB}px, 0)`,
      }}
      className="fixed left-0 top-0 rounded-xl overflow-hidden bg-card ring-2 ring-primary shadow-xl will-change-transform"
    >
      <img src={flight.imageSrc} alt="" className="w-full h-full object-cover" />
    </div>
  );
}
