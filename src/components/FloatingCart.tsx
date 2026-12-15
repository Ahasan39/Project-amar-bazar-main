import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart";

export function FloatingCart() {
  const { count, subtotal } = useCart();
  const [chatOpen, setChatOpen] = useState(false);
  const whatsappNumber = "8801234567890";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("আসসালামু আলাইকুম, আমি একটি প্রশ্ন করতে চাই।")}`;

  return (
    <>
      {/* Floating cart pill (mobile) */}
      <div className="lg:hidden fixed right-3 top-40 z-30">
        <Link to="/cart" className="flex flex-col items-center bg-primary text-primary-foreground rounded-md shadow-lg px-3 py-2 min-w-[64px]">
          <ShoppingBag size={18} />
          <span className="text-[11px] font-semibold mt-1">{count} Items</span>
          <span className="text-[11px] font-bold bg-card text-primary rounded px-2 mt-1 w-full text-center">৳{subtotal.toLocaleString()}</span>
        </Link>
      </div>

      {/* WhatsApp Chat Panel */}
      {chatOpen && (
        <div className="fixed right-3 bottom-32 lg:bottom-24 z-40 w-[300px] rounded-2xl shadow-2xl overflow-hidden border border-border animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="bg-gradient-to-br from-[#25D366] to-[#128C7E] p-5 text-white">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <WhatsAppIcon className="w-6 h-6 text-white" />
              </div>
              <button onClick={() => setChatOpen(false)} aria-label="Close chat" className="text-white/90 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <h3 className="font-bold text-base leading-tight">Hi there! 👋</h3>
            <p className="text-xs text-white/90 mt-1">How can we help you today?</p>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-card hover:bg-muted px-4 py-3 transition-colors"
          >
            <span className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
              <WhatsAppIcon className="w-5 h-5 text-white" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">Message us</p>
              <p className="text-xs text-muted-foreground">Typically replies in 1 minute</p>
            </div>
          </a>
        </div>
      )}

      {/* WhatsApp floating button */}
      <button
        onClick={() => setChatOpen((v) => !v)}
        aria-label="Chat on WhatsApp"
        className="fixed right-3 bottom-20 lg:bottom-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-105"
      >
        {chatOpen ? <X size={24} /> : <WhatsAppIcon className="w-7 h-7" />}
      </button>
    </>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}
