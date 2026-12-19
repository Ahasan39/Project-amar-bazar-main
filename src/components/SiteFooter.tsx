import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-card mt-10 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <Link to="/" aria-label="SaudaGhor — Home" className="mb-4 bg-card inline-block px-3 py-2 rounded-md">
              <img src={logo} alt="SaudaGhor logo" className="h-10 w-auto" />
            </Link>
            <p className="text-sm text-card/70 leading-relaxed">
              Your trusted online grocery store for authentic, pure, and organic food products delivered to your doorstep.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" aria-label="SaudaGhor on Facebook" className="w-8 h-8 rounded-full bg-card/10 flex items-center justify-center hover:bg-primary transition-colors text-sm font-bold">f</a>
              <a href="#" aria-label="SaudaGhor on LinkedIn" className="w-8 h-8 rounded-full bg-card/10 flex items-center justify-center hover:bg-primary transition-colors text-sm font-bold">in</a>
              <a href="#" aria-label="SaudaGhor on YouTube" className="w-8 h-8 rounded-full bg-card/10 flex items-center justify-center hover:bg-primary transition-colors text-sm font-bold">yt</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-card mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-card/70">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/shop" className="hover:text-primary transition-colors">Shop</Link></li>
              <li><Link to="/brands" className="hover:text-primary transition-colors">All Brands</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link to="/faq" className="hover:text-primary transition-colors">FAQs</Link></li>
              <li><Link to="/track-order" className="hover:text-primary transition-colors">Track Order</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-card mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-card/70">
              <li><Link to="/collections/$slug" params={{ slug: "oil-ghee" }} className="hover:text-primary transition-colors">Oil & Ghee</Link></li>
              <li><Link to="/collections/$slug" params={{ slug: "honey" }} className="hover:text-primary transition-colors">Honey</Link></li>
              <li><Link to="/collections/$slug" params={{ slug: "dates" }} className="hover:text-primary transition-colors">Dates</Link></li>
              <li><Link to="/collections/$slug" params={{ slug: "spices" }} className="hover:text-primary transition-colors">Spices</Link></li>
              <li><Link to="/collections/$slug" params={{ slug: "nuts-seeds" }} className="hover:text-primary transition-colors">Nuts & Seeds</Link></li>
              <li><Link to="/collections/$slug" params={{ slug: "beverage" }} className="hover:text-primary transition-colors">Beverage</Link></li>
            </ul>
          </div>

          {/* Policies & Contact */}
          <div>
            <h3 className="font-semibold text-card mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm text-card/70 mb-4">
              <li><Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/refund-policy" className="hover:text-primary transition-colors">Refund Policy</Link></li>
              <li><Link to="/shipping-policy" className="hover:text-primary transition-colors">Shipping Policy</Link></li>
            </ul>
            <h3 className="font-semibold text-card mb-3">Contact</h3>
            <ul className="space-y-2 text-sm text-card/70">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0 text-primary" />
                <a href="tel:+8801820007128" className="hover:text-primary transition-colors">
                  +880 1820-007128
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0 text-primary" />
                <a href="mailto:info@saudaghor.com" className="hover:text-primary transition-colors">
                  info@saudaghor.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-card/10 mt-8 pt-6 text-center text-sm text-card/50">
          <p>&copy; {new Date().getFullYear()} SaudaGhor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
