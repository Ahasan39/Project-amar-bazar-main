import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { brandAmbassadorVideos, type BrandAmbassadorVideo } from "@/data/brandAmbassadors";

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function BrandAmbassadorsSection() {
  const total = brandAmbassadorVideos.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [modalVideoIndex, setModalVideoIndex] = useState<number | null>(null);
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const [embedError, setEmbedError] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const lastFocusedTriggerRef = useRef<HTMLElement | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const openModal = useCallback((index: number, triggerEl?: HTMLElement | null) => {
    lastFocusedTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setActiveIndex(index);
    setEmbedLoaded(false);
    setEmbedError(false);
    setModalVideoIndex(index);
  }, []);

  const closeModal = useCallback(() => {
    setModalVideoIndex(null);
    setEmbedLoaded(false);
    setEmbedError(false);
    window.requestAnimationFrame(() => {
      lastFocusedTriggerRef.current?.focus();
    });
  }, []);

  const stepModal = useCallback(
    (delta: number) => {
      setEmbedLoaded(false);
      setEmbedError(false);
      setModalVideoIndex((prev) => {
        if (prev === null) return null;
        const next = (prev + delta + total) % total;
        setActiveIndex(next);
        return next;
      });
    },
    [total],
  );

  // Modal keyboard controls (Escape, ArrowLeft, ArrowRight) + scroll lock
  useEffect(() => {
    if (modalVideoIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => modalCloseBtnRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepModal(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepModal(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalVideoIndex, closeModal, stepModal]);

  const handleCarouselKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (modalVideoIndex !== null) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const deltaX = event.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) < 42) return;
    if (deltaX > 0) goPrev();
    else goNext();
  };

  const activeModalVideo: BrandAmbassadorVideo | null =
    modalVideoIndex !== null ? (brandAmbassadorVideos[modalVideoIndex] ?? null) : null;

  return (
    <section aria-labelledby="brand-ambassadors-heading" className="mx-auto max-w-7xl px-4 py-8">
      <div className="text-center mb-6">
        <h2
          id="brand-ambassadors-heading"
          className="text-xl font-bold text-foreground inline-block relative pb-2"
        >
          Brand Ambassadors
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-14 rounded-full bg-primary"
          />
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-2">
          Campaign highlights &amp; pure food stories from the SaudaGhor community
        </p>
      </div>

      {/* Framed Coverflow / Spotlight Container */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="SaudaGhor Brand Ambassadors videos"
        tabIndex={0}
        onKeyDown={handleCarouselKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
        className="relative rounded-2xl bg-card border border-border/80 shadow-xs overflow-hidden px-2 sm:px-6 py-5 sm:py-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {/* Subtle edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 sm:w-14 bg-gradient-to-r from-card via-card/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 sm:w-14 bg-gradient-to-l from-card via-card/70 to-transparent"
        />

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous ambassador video"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-card/95 border border-border text-foreground hover:border-primary hover:text-primary shadow-md flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next ambassador video"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-card/95 border border-border text-foreground hover:border-primary hover:text-primary shadow-md flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ChevronRight size={20} />
        </button>

        {/* Coverflow Stage (fixed height prevents CLS) */}
        <div className="relative h-[270px] sm:h-[318px] lg:h-[364px] select-none">
          {brandAmbassadorVideos.map((video, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isSide = absOffset === 1;
            const isVisible = absOffset <= 2;

            let shiftPercent = 0;
            let scale = 1;
            let opacity = 1;
            let zIndex = 20;

            if (absOffset === 1) {
              shiftPercent = offset * 97;
              scale = 0.85;
              opacity = 0.94;
              zIndex = 10;
            } else if (absOffset === 2) {
              shiftPercent = offset * 91;
              scale = 0.74;
              opacity = 0.55;
              zIndex = 5;
            } else if (absOffset > 2) {
              shiftPercent = Math.sign(offset) * 210;
              scale = 0.65;
              opacity = 0;
              zIndex = 1;
            }

            const cardStyle: CSSProperties = {
              transform: `translate3d(calc(-50% + ${shiftPercent}%), -50%, 0) scale3d(${scale}, ${scale}, 1)`,
              opacity,
              zIndex,
            };

            return (
              <article
                key={video.id}
                aria-hidden={!isVisible}
                style={cardStyle}
                className={`ambassador-card absolute left-1/2 top-1/2 w-[264px] sm:w-[330px] lg:w-[400px] rounded-xl bg-card border overflow-hidden ${
                  isActive
                    ? "border-primary/25 shadow-[0_18px_40px_rgba(0,0,0,0.14)]"
                    : "border-border shadow-[0_6px_18px_rgba(0,0,0,0.06)]"
                } ${isVisible ? "pointer-events-auto" : "pointer-events-none"}`}
              >
                {/* Thumbnail + Play Overlay */}
                <div className="relative aspect-[16/10] bg-muted overflow-hidden group">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isActive
                        ? "bg-gradient-to-t from-black/45 via-black/15 to-black/15"
                        : "bg-black/25 group-hover:bg-black/15"
                    }`}
                  />

                  {/* Main card click target: centers side card or opens modal on active card */}
                  <button
                    type="button"
                    tabIndex={isActive || isSide ? 0 : -1}
                    onClick={(e) => {
                      if (isActive) {
                        openModal(index, e.currentTarget);
                      } else {
                        setActiveIndex(index);
                      }
                    }}
                    aria-label={
                      isActive
                        ? `Play video: ${video.title}`
                        : `Focus ambassador video: ${video.title}`
                    }
                    className="absolute inset-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    <span
                      className={`rounded-full bg-primary/95 text-primary-foreground shadow-[0_6px_20px_rgba(245,114,36,0.45)] flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
                        isActive ? "w-12 h-12 sm:w-14 sm:h-14" : "w-10 h-10 sm:w-11 sm:h-11"
                      }`}
                    >
                      <Play
                        size={isActive ? 22 : 18}
                        fill="currentColor"
                        className="ml-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {/* Duration badge (active card) */}
                  {isActive && (
                    <span className="pointer-events-none absolute left-3 bottom-2.5 rounded bg-black/65 backdrop-blur-xs px-2 py-0.5 text-[10px] font-semibold text-white tabular-nums">
                      {video.duration}
                    </span>
                  )}

                  {/* Mute / Unmute toggle on active card */}
                  {isActive && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMuted((prev) => !prev);
                      }}
                      aria-label={muted ? "Unmute video preview" : "Mute video preview"}
                      aria-pressed={!muted}
                      className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-xs text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    </button>
                  )}
                </div>

                {/* Card Footer */}
                <div className="px-3.5 sm:px-4 py-3 sm:py-3.5 flex items-center justify-between gap-2.5 bg-card">
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-semibold text-foreground line-clamp-1 ${
                        isActive ? "text-sm sm:text-[15px]" : "text-xs sm:text-sm"
                      }`}
                    >
                      {video.title}
                    </h3>
                    <p className="text-[11px] text-muted-foreground mt-0.5 tabular-nums">
                      {video.date}
                    </p>
                  </div>

                  {isActive && (
                    <button
                      type="button"
                      onClick={(e) => openModal(index, e.currentTarget)}
                      aria-label={`Open ${video.title}`}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-foreground hover:text-primary hover:bg-primary/10 transition-colors flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ArrowRight size={18} />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-3">
          {brandAmbassadorVideos.map((video, idx) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ambassador story ${idx + 1}: ${video.title}`}
              aria-current={idx === activeIndex ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-200 ${
                idx === activeIndex
                  ? "w-6 bg-primary"
                  : "w-2 bg-muted-foreground/35 hover:bg-muted-foreground/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Lightweight Video Player Modal */}
      {activeModalVideo && modalVideoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ambassador-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="ambassador-modal-backdrop fixed inset-0 z-[55] bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div className="ambassador-modal-panel w-full max-w-3xl rounded-2xl bg-card border border-border shadow-2xl overflow-hidden flex flex-col max-h-[calc(100dvh-2rem)]">
            {/* Modal Header */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-border flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3
                  id="ambassador-modal-title"
                  className="text-sm sm:text-base font-bold text-foreground truncate"
                >
                  {activeModalVideo.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">
                  {activeModalVideo.ambassadorName} · {activeModalVideo.date}
                </p>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEmbedLoaded(false);
                    setEmbedError(false);
                    setMuted((prev) => !prev);
                  }}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  aria-pressed={!muted}
                  className="w-8 h-8 rounded-full border border-border text-foreground hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
                >
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <button
                  ref={modalCloseBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Close video player"
                  className="w-8 h-8 rounded-full border border-border text-foreground hover:border-primary hover:text-primary flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* 16:9 Media Stage */}
            <div className="relative aspect-video bg-black overflow-hidden">
              {activeModalVideo.youtubeId && !embedError ? (
                <>
                  {!embedLoaded && (
                    <div className="absolute inset-0 z-0">
                      <img
                        src={activeModalVideo.thumbnail}
                        alt=""
                        className="w-full h-full object-cover opacity-50"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <span className="rounded-full bg-card/90 text-foreground px-3.5 py-1.5 text-xs font-semibold shadow-md">
                          Loading video…
                        </span>
                      </div>
                    </div>
                  )}
                  <iframe
                    key={`${activeModalVideo.id}-${muted ? "muted" : "sound"}`}
                    src={`https://www.youtube-nocookie.com/embed/${activeModalVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&mute=${muted ? 1 : 0}`}
                    title={activeModalVideo.title}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    onLoad={() => setEmbedLoaded(true)}
                    onError={() => setEmbedError(true)}
                    className="relative z-10 w-full h-full border-0"
                  />
                </>
              ) : activeModalVideo.videoUrl && !embedError ? (
                <video
                  key={activeModalVideo.id}
                  src={activeModalVideo.videoUrl}
                  poster={activeModalVideo.thumbnail}
                  controls
                  autoPlay
                  muted={muted}
                  playsInline
                  onError={() => setEmbedError(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="relative w-full h-full">
                  <img
                    src={activeModalVideo.thumbnail}
                    alt={activeModalVideo.title}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30 flex flex-col items-center justify-center text-center px-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-3 py-1 text-[11px] font-semibold shadow-md">
                      <Sparkles size={12} aria-hidden="true" />
                      {embedError ? "Embed Blocked by Browser" : "Campaign Preview"} ·{" "}
                      {activeModalVideo.duration}
                    </span>
                    <p className="mt-3 max-w-lg text-sm sm:text-base font-medium text-white leading-relaxed">
                      {activeModalVideo.caption}
                    </p>
                    {activeModalVideo.youtubeId && (
                      <a
                        href={`https://www.youtube.com/watch?v=${activeModalVideo.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                      >
                        Watch on YouTube
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer / Prev-Next Navigation */}
            <div className="px-4 sm:px-5 py-3 border-t border-border bg-card flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xs text-muted-foreground tabular-nums">
                  Story {modalVideoIndex + 1} of {total}
                </span>
                {activeModalVideo.needsReplacement && (
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                    Temporary stand-in video
                  </span>
                )}
                {activeModalVideo.youtubeId && (
                  <a
                    href={`https://www.youtube.com/watch?v=${activeModalVideo.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    Watch on YouTube
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => stepModal(-1)}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <ChevronLeft size={14} />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => stepModal(1)}
                  className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Next
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
