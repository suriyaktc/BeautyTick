import { Link, useLocation } from "react-router-dom";
import { User, signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { Sparkles, LayoutDashboard, User as UserIcon, Calendar, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

interface NavigationProps {
  user: User | null;
}

export default function Navigation({ user }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const navLinks = [
    { name: "Experience", href: "/experience", icon: Sparkles },
    { name: "Intelligence", href: "/dashboard", icon: LayoutDashboard },
    { name: "Booking", href: "/booking", icon: Calendar },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-full border-white/10 shadow-2xl">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-[#C19A6B] to-[#D4B08C] rounded-lg flex items-center justify-center font-bold text-black text-xl">B</div>
          <span className="font-bold text-xl tracking-tighter hidden sm:block">BEAUTYTICK</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#C19A6B]",
                location.pathname === link.href ? "text-[#C19A6B]" : "text-white/60"
              )}
            >
              <link.icon className="w-4 h-4" />
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <Link to="/profile" className="flex items-center gap-3 glass py-1 pl-1 pr-3 rounded-full border-white/10 hover:border-[#C19A6B]/50 transition-colors">
              <img src={user.photoURL || ""} alt={user.displayName || ""} className="w-8 h-8 rounded-full border border-white/20" />
              <span className="text-sm font-medium hidden lg:block">{user.displayName?.split(' ')[0]}</span>
            </Link>
          ) : (
            <button
              onClick={handleLogin}
              className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-[#C19A6B] hover:text-black transition-all active:scale-95"
            >
              Login
            </button>
          )}

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 glass p-6 rounded-3xl md:hidden flex flex-col gap-4 border-white/10"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 text-lg font-medium p-3 rounded-xl hover:bg-white/5"
              >
                <link.icon className="w-5 h-5 text-[#C19A6B]" />
                {link.name}
              </Link>
            ))}
            {user && (
              <button
                onClick={() => signOut(auth)}
                className="text-left p-3 text-red-400 font-medium"
              >
                Sign Out
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
