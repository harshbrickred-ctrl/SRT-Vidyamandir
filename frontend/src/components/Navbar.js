import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { List, X } from "@phosphor-icons/react";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Academics", href: "/#academics" },
  { label: "Events", href: "/#events" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const handleNavClick = (href) => {
    setOpen(false);
    if (href.startsWith("/#")) {
      if (location.pathname !== "/") {
        window.location.href = href;
        return;
      }
      const el = document.getElementById(href.replace("/#", ""));
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav data-testid="main-navbar" className="glass-header fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to="/" className="flex items-center gap-3" data-testid="navbar-logo">
            <div className="w-10 h-10 rounded-full bg-[#254030] flex items-center justify-center">
              <span className="text-white font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>SRT</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-[#1D2A24] leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                S.R.T. Vidyamandir
              </p>
              <p className="text-xs text-[#5C6B61]">High School & Junior College</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="link-underline text-sm font-medium text-[#1D2A24] hover:text-[#254030] transition-colors"
                data-testid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link to="/admissions">
              <Button
                className="rounded-full bg-[#C8553D] hover:bg-[#b04832] text-white text-sm px-5"
                data-testid="nav-admissions-btn"
              >
                Admissions Open
              </Button>
            </Link>
            <button
              className="lg:hidden p-2 text-[#1D2A24]"
              onClick={() => setOpen(!open)}
              data-testid="mobile-menu-toggle"
            >
              {open ? <X size={24} /> : <List size={24} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-[#F9F8F6] border-t border-[#DCD7CE] px-4 pb-4" data-testid="mobile-menu">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="block w-full text-left py-3 text-sm font-medium text-[#1D2A24] border-b border-[#DCD7CE]/50"
              data-testid={`mobile-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
