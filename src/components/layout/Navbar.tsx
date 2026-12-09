"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, User, LogOut, ChevronDown, LayoutDashboard, Search } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth-context";
import { useStore } from "@/lib/store";
import { SearchDialog } from "@/components/shared/SearchDialog";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAnonymous, loading, logout } = useAuth();
  const signedIn = !loading && user && !isAnonymous;
  const { pages } = useStore();
  // Admin-created pages slot in before "Contact" so it stays the last link.
  const pageLinks = pages
    .filter((p) => p.status === "published" && p.showInNavbar)
    .map((p) => ({ label: p.title, href: `/${p.slug}` }));
  const navLinks = [...NAV_LINKS.slice(0, -1), ...pageLinks, ...NAV_LINKS.slice(-1)];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Ctrl/Cmd+K opens search from anywhere, as does "/" — but never while the
  // visitor is typing in a field, where "/" is a literal character.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const el = document.activeElement as HTMLElement | null;
        const tag = el?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el?.isContentEditable) return;
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [menuOpen]);

  const handleLogout = async () => {
    await logout();
    toast.success("Signed out");
    router.push("/");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "glass border-b border-white/8 shadow-lg shadow-black/20" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo priority />

        {/* The inline nav appears at lg, not md: seven links plus the search
            and account controls leave exactly 0px of slack at 768px, and
            `navLinks` grows at runtime with every admin page flagged
            showInNavbar — so md would overflow the moment one is added.
            Tablets get the drawer instead. */}
        <div className="hidden items-center gap-6 lg:flex lg:gap-8">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-teal",
                  active ? "text-teal" : "text-white/80"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search the site"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/80 transition-colors hover:border-teal/40 hover:text-teal"
          >
            <Search className="h-4 w-4" />
          </button>
          {signedIn ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-white/10 py-1.5 pl-1.5 pr-3 text-sm font-medium text-white/85 transition-colors hover:border-teal/40"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal/15 text-teal">
                  <User className="h-3.5 w-3.5" />
                </span>
                {user?.displayName?.split(" ")[0] ?? "Account"}
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", menuOpen && "rotate-180")} />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-48 overflow-hidden rounded-xl border border-white/10 bg-surface shadow-teal-glow"
                  >
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 px-4 py-3 text-sm text-white/85 transition-colors hover:bg-white/5 hover:text-teal"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 px-4 py-3 text-sm text-red-400/90 transition-colors hover:bg-red-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <LinkButton href="/login" size="sm">
              Sign In
            </LinkButton>
          )}
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search the site"
            className="rounded-lg p-2 text-white"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="rounded-lg p-2 text-white"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 top-16 z-40 bg-navy-dark/70 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
              className="fixed right-0 top-16 z-40 flex h-[calc(100vh-4rem)] w-72 max-w-[85vw] flex-col gap-1 border-l border-white/10 bg-navy p-6 shadow-2xl lg:hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-white/5 hover:text-teal",
                    pathname === link.href ? "text-teal" : "text-white/85"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              {signedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="rounded-lg px-3 py-3 text-base font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-teal"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="mt-2 flex items-center gap-2 rounded-lg px-3 py-3 text-base font-medium text-red-400/90 transition-colors hover:bg-red-500/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </>
              ) : (
                <LinkButton href="/login" className="mt-4 w-full">
                  Sign In
                </LinkButton>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
