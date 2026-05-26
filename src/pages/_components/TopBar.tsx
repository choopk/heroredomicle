import { Search, ChevronDown, Menu, LogOut, User } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";
import { useAuth } from "@/hooks/use-auth.ts";

const Logo = () => (
  <img
    src="https://hercules-cdn.com/file_k1jx7U6boby5m5UqSb72k6M7"
    alt="Redomicile.com"
    className="h-9 w-auto object-contain"
  />
);

function UserMenu() {
  const { user, signout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-gray-200 hover:text-white cursor-pointer transition-colors"
      >
        {user?.profile.avatar ? (
          <img src={user.profile.avatar as string} alt="" className="w-7 h-7 rounded-full object-cover border border-white/20" />
        ) : (
          <div className="w-7 h-7 rounded-full bg-[#179FA5]/30 border border-[#179FA5]/50 flex items-center justify-center">
            <User className="w-4 h-4 text-[#179FA5]" />
          </div>
        )}
        <span className="text-sm hidden lg:block">{user?.profile.name?.split(" ")[0] ?? "Account"}</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-white/10 shadow-2xl z-50 py-2 overflow-hidden"
          style={{ backgroundColor: "#0a1e2e" }}
        >
          <div className="px-4 py-2 border-b border-white/10 mb-1">
            <p className="text-sm font-medium text-white truncate">{user?.profile.name ?? "User"}</p>
            <p className="text-xs text-gray-400 truncate">{user?.profile.email ?? ""}</p>
          </div>
          <button
            onClick={() => { setOpen(false); void signout(); }}
            className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

function SignInBtn({ className }: { className?: string }) {
  const { signinRedirect } = useAuth();
  return (
    <button
      onClick={() => void signinRedirect()}
      className={className}
    >
      Sign In
    </button>
  );
}

export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#0d2433] text-white border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <Logo />
        </div>

        {/* Right side - desktop */}
        <div className="hidden md:flex items-center gap-5 text-sm flex-shrink-0">
          <button className="flex items-center gap-1 text-gray-300 hover:text-white cursor-pointer transition-colors">
            US Edition <ChevronDown className="w-3 h-3" />
          </button>

          <AuthLoading>
            <div className="w-16 h-4 bg-white/10 rounded animate-pulse" />
          </AuthLoading>

          <Unauthenticated>
            <SignInBtn className="text-gray-300 hover:text-white cursor-pointer transition-colors bg-transparent text-sm" />
          </Unauthenticated>

          <Authenticated>
            <UserMenu />
          </Authenticated>

          <button
            className="text-white text-sm font-medium px-5 py-2 rounded cursor-pointer transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(90deg, #07555a, #1bc8cf)" }}
          >
            Subscribe
          </button>
          <button className="text-gray-300 hover:text-white cursor-pointer transition-colors">
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-300 hover:text-white cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 px-4 py-4 flex flex-col gap-4 text-sm">
          <button className="flex items-center gap-1 text-gray-300 hover:text-white cursor-pointer text-left">
            US Edition <ChevronDown className="w-3 h-3" />
          </button>
          <Unauthenticated>
            <SignInBtn className="text-gray-300 hover:text-white cursor-pointer text-left bg-transparent text-sm" />
          </Unauthenticated>
          <Authenticated>
            <UserMenu />
          </Authenticated>
          <button
            className="text-white text-sm font-medium px-5 py-2 rounded cursor-pointer w-fit transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(90deg, #07555a, #1bc8cf)" }}
          >
            Subscribe
          </button>
        </div>
      )}
    </header>
  );
}
