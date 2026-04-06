import { useState, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";

function Navbar({ onLogout }) {
  // State for menus
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Refs for detecting clicks outside of the menus
  const mobileMenuRef = useRef(null);
  const profileMenuRef = useRef(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setIsMobileMenuOpen(false);
      }
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target)
      ) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus when pressing Escape
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  // Handlers
  const handleMenuClick = (feature) => {
    toast(`${feature} coming soon!`, { icon: "🛠️" });
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  };

  const handleSignOut = () => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
    if (onLogout) onLogout();
  };

  return (
    <nav className="bg-indigo-600 sticky top-0 z-40 w-full shadow-md border-b border-indigo-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ================= LEFT: LOGO ================= */}
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 14l9-5-9-5-9 5 9 5z"
                />
              </svg>
            </div>
            <h1 className="text-lg md:text-xl font-bold text-white tracking-tight">
              FlexiSAF{" "}
              <span className="text-indigo-200 font-medium">Portal</span>
            </h1>
          </div>

          {/* ================= RIGHT: CONTROLS ================= */}
          <div className="flex items-center gap-3">
            {/* Notification Bell (All Screens) */}
            <button
              onClick={() => toast.success("No new notifications")}
              className="relative p-2 rounded-full text-white hover:bg-white/10 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.4-1.4A2 2 0 0118 14V11a6 6 0 10-12 0v3c0 .5-.2 1-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1"
                />
              </svg>
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full animate-pulse border border-indigo-600"></span>
            </button>

            {/* Desktop Profile Dropdown (Hidden on Mobile) */}
            <div className="hidden md:block relative" ref={profileMenuRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-200 text-indigo-900 flex items-center justify-center font-bold text-xs shadow-inner">
                  CO
                </div>
                <span className="text-white text-sm font-bold tracking-wide">
                  Chioma
                </span>
                <svg
                  className={`w-4 h-4 text-indigo-200 transition-transform ${isProfileOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>

              {/* Desktop Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50 animate-fade-in">
                  <button
                    onClick={() => handleMenuClick("Profile")}
                    className="w-full text-left px-4 py-3 text-slate-700 hover:bg-slate-50 font-bold text-sm transition-colors flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      ></path>
                    </svg>
                    My Profile
                  </button>
                  <div className="border-t border-slate-100"></div>
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-3 text-rose-600 hover:bg-rose-50 font-bold text-sm transition-colors flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4 text-rose-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      ></path>
                    </svg>
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Icon (Hidden on Desktop) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors"
            >
              {isMobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ====== MOBILE DROPDOWN ====== */}
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="absolute w-full bg-indigo-700 border-t border-indigo-500 shadow-xl z-50 animate-fade-in md:hidden"
        >
          <div className="px-4 py-3 space-y-1">
            <button
              onClick={() => handleMenuClick("Profile")}
              className="w-full text-left px-4 py-3 text-indigo-50 hover:bg-white/10 rounded-lg font-bold text-sm transition-colors flex items-center gap-3"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                ></path>
              </svg>
              My Profile
            </button>
            <div className="border-t border-indigo-500/50 my-2"></div>
            <button
              onClick={handleSignOut}
              className="w-full text-left px-4 py-3 text-rose-300 hover:bg-white/10 rounded-lg font-bold text-sm transition-colors flex items-center gap-3"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                ></path>
              </svg>
              Sign Out
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
