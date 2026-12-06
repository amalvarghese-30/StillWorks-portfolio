import logoDark from "@/assets/logo-dark.webp";
import logoLight from "@/assets/logo-light.webp";
import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Work", section: "work" },
  { label: "About", section: "about" },
  { label: "Services", section: "services" },
  { label: "Contact", section: "contact" },
];

const Navbar = () => {
  const { isDark, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const goToSection = (section: string) => {
    if (location.pathname === "/") {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      setMenuOpen(false);
      return;
    }

    navigate(`/#${section}`);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <button
          onClick={() => {
            navigate("/");
            setMenuOpen(false);
          }}
          className="hover:opacity-80 transition-opacity"
        >
          <img
            src={isDark ? logoDark : logoLight}
            alt="Stillworks logo"
            width={240}
            height={100}
            className="h-12 w-[115px] object-contain shrink-0"
          />
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => goToSection(link.section)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 tracking-wide uppercase"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggle}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-full border border-border hover:bg-accent transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-foreground transition-transform duration-200" />
            ) : (
              <Moon className="w-4 h-4 text-foreground transition-transform duration-200" />
            )}
          </button>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-foreground"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-background flex flex-col items-center justify-center animate-in fade-in duration-200">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-5 right-6 min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-foreground"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>

          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => goToSection(link.section)}
                className="text-3xl font-display font-bold text-foreground tracking-tight hover:opacity-80 transition-opacity"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;
