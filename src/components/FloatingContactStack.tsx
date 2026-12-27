import { useEffect, useRef, type CSSProperties } from "react";
import { Phone, X } from "lucide-react";

const PHONE_DISPLAY = "+880 1820-007128";
const PHONE_HREF = "tel:+8801820007128";
const WHATSAPP_NUMBER = "8801820007128";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "আসসালামু আলাইকুম, SaudaGhor (সওদাঘর) সম্পর্কে আমার একটি প্রশ্ন আছে।",
)}`;
const MESSENGER_HREF = "https://m.me/saudaghor";

interface FloatingContactStackProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function FloatingContactStack({ isOpen, onToggle, onClose }: FloatingContactStackProps) {
  const stackRootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Outside-click dismissal
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (stackRootRef.current && !stackRootRef.current.contains(target)) {
        onClose();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen, onClose]);

  // Escape key dismissal with focus return to trigger
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onClose();
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const actions = [
    {
      id: "call",
      label: `Call ${PHONE_DISPLAY}`,
      tooltip: `Call ${PHONE_DISPLAY}`,
      href: PHONE_HREF,
      external: false,
      bgClass: "bg-[#16A34A] hover:bg-[#15803D]",
      openDelay: "120ms",
      closeDelay: "0ms",
      offsetY: "174px",
      icon: <Phone className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />,
    },
    {
      id: "whatsapp",
      label: "Chat on WhatsApp",
      tooltip: "WhatsApp",
      href: WHATSAPP_HREF,
      external: true,
      bgClass: "bg-[#25D366] hover:bg-[#1ebe57]",
      openDelay: "60ms",
      closeDelay: "45ms",
      offsetY: "116px",
      icon: <WhatsAppIcon className="w-[22px] h-[22px]" />,
    },
    {
      id: "messenger",
      label: "Chat on Messenger",
      tooltip: "Messenger",
      href: MESSENGER_HREF,
      external: true,
      bgClass: "bg-[#0084FF] hover:bg-[#006FE0]",
      openDelay: "0ms",
      closeDelay: "90ms",
      offsetY: "58px",
      icon: <MessengerIcon className="w-[22px] h-[22px]" />,
    },
  ];

  return (
    <div
      ref={stackRootRef}
      className={`fixed right-3 lg:right-5 bottom-[74px] lg:bottom-6 flex flex-col items-center gap-2 lg:gap-2.5 ${
        isOpen ? "z-[44]" : "z-40"
      }`}
    >
      {/* Expandable upward stack of circular contact/social actions */}
      <div
        id="floating-contact-stack"
        role="group"
        aria-label="SaudaGhor contact options"
        aria-hidden={!isOpen}
        className={`flex flex-col items-center gap-2 lg:gap-2.5 ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {actions.map((action) => {
          const style = {
            "--stack-offset": action.offsetY,
            "--stack-delay-open": action.openDelay,
            "--stack-delay-close": action.closeDelay,
          } as CSSProperties;

          return (
            <div
              key={action.id}
              data-state={isOpen ? "open" : "closed"}
              style={style}
              className="contact-stack-item relative group"
            >
              <a
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noopener noreferrer" : undefined}
                tabIndex={isOpen ? 0 : -1}
                aria-label={action.label}
                onClick={onClose}
                className={`w-11 h-11 lg:w-12 lg:h-12 rounded-full ${action.bgClass} text-white shadow-[0_6px_18px_rgba(0,0,0,0.2)] flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
              >
                {action.icon}
              </a>

              {/* Subtle desktop tooltip label */}
              <span
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-2.5 whitespace-nowrap rounded-md bg-foreground/95 text-card px-2.5 py-1 text-xs font-medium shadow-md opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
              >
                {action.tooltip}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom circular trigger button (smooth ambient float + pulse + WhatsApp <-> Close X morph) */}
      <div data-open={isOpen} className="contact-fab-idle relative">
        {!isOpen && (
          <>
            <span
              aria-hidden="true"
              className="contact-fab-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/55"
            />
            <span
              aria-hidden="true"
              className="contact-fab-ring-delayed pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/40"
            />
          </>
        )}
        <button
          ref={triggerRef}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls="floating-contact-stack"
          aria-label={isOpen ? "Close contact options" : "Open SaudaGhor contact options"}
          className="relative w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white shadow-[0_8px_24px_rgba(37,211,102,0.42)] flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span
            data-visible={!isOpen}
            className="contact-stack-icon absolute inset-0 flex items-center justify-center"
          >
            <WhatsAppIcon className="contact-fab-wiggle w-6 h-6 lg:w-7 lg:h-7" />
          </span>
          <span
            data-visible={isOpen}
            data-role="close"
            className="contact-stack-icon absolute inset-0 flex items-center justify-center"
          >
            <X className="w-6 h-6" strokeWidth={2.4} aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function MessengerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78c.02.57.61.94 1.13.71l1.98-.87c.17-.07.36-.09.54-.04.91.25 1.88.38 2.89.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm5.99 7.46-2.94 4.66c-.47.74-1.47.92-2.18.4l-2.34-1.75a.6.6 0 00-.72 0l-3.16 2.4c-.42.32-.97-.19-.69-.64l2.94-4.66c.47-.74 1.47-.92 2.18-.4l2.34 1.75a.6.6 0 00.72 0l3.16-2.4c.42-.32.97.19.69.64z" />
    </svg>
  );
}
