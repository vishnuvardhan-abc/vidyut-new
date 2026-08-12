import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { COMPANY } from "@/lib/site-data";
import logo from "@/assets/logo.png";
type NavItem = { to: string; label: string; exact?: boolean };

const NAV: NavItem[] = [
  { to: "/", label: "Home", exact: true },
  { to: "/about", label: "About" },
  { to: "/categories", label: "Categories" },
  { to: "/infrastructure", label: "Infrastructure" },
  // { to: "/quality", label: "Quality" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white border-b border-border shadow-md">
      <div className="container-x flex h-20 items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
         <img
  src={logo}
  alt="Vidyut Industrial Corporation"
  className="h-20 w-auto"
/>

         
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm transition-colors ${
                  isActive
                    ? "text-primary font-semibold"
                    : "text-ink-soft hover:text-primary font-medium"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Side */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-sm font-semibold text-ink"
          >
            <Phone className="h-4 w-4" />
            {COMPANY.phoneDisplay}
          </a>

          <Link to="/enquiry" className="btn-primary">
            Enquiry
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-ink"
          aria-label="Toggle Menu"
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-white shadow-lg animate-fade-in">
          <nav className="container-x flex flex-col py-4">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.exact}
                className={({ isActive }) =>
                  `py-3 text-base border-b border-border last:border-0 ${
                    isActive
                      ? "font-semibold text-primary"
                      : "font-medium text-ink"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link to="/enquiry" className="btn-primary mt-4">
              Enquiry Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}