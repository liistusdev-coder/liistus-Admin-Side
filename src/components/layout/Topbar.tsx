import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import bellIcon from "../icons/bell-01.svg";
import chevronIcon from "../icons/chevron-down.svg";
import hamburgerIcon from "../icons/hamburger.svg";
import logoutIcon from "../icons/logout.svg";

type TopbarUser = {
  name: string;
  role: string;
  initials: string;
  avatarColor?: string;
};

type TopbarProps = {
  appName?: string;
  user?: TopbarUser;
  notificationCount?: number;
  mobileNavOpen?: boolean;
  onToggleMobileNav?: () => void;
  onSignOut?: () => void;
};

const MENU_ITEMS = ["Profile", "Settings", "Sign out"] as const;

export const Topbar: React.FC<TopbarProps> = ({
  appName = "Liistus",
  user = {
    name: "Oguneye Ibrahim",
    role: "Administrator",
    initials: "OI",
    avatarColor: "#0AADA6",
  },
  notificationCount = 0,
  mobileNavOpen = false,
  onToggleMobileNav,
  onSignOut,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutsideClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setLogoutModalOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (logoutModalOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [logoutModalOpen]);

  const hasNotifications = notificationCount > 0;

  const handleMenuItemClick = (item: (typeof MENU_ITEMS)[number]) => {
    setMenuOpen(false);

    if (item === "Sign out") {
      setLogoutModalOpen(true);
    }
  };

  const handleCloseLogoutModal = () => {
    setLogoutModalOpen(false);
  };

  const handleProceedToLogout = () => {
    setLogoutModalOpen(false);
    onSignOut?.();
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#020D12] border-b border-white/10">
        <div className="h-21 px-4 sm:px-8 lg:px-14 py-5 flex items-center justify-between">

          {/* Left — Hamburger (mobile + tablet) + Logo */}
          <div className="flex items-center gap-3">

            {/* Hamburger — now on mobile + tablet */}
            <button
              type="button"
              onClick={onToggleMobileNav}
              className="lg:hidden h-9 w-9 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
              aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileNavOpen}
            >
              {mobileNavOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <img src={hamburgerIcon} alt="" aria-hidden="true" className="h-5 w-5" />
              )}
            </button>

            {/* Logo */}
            <Link
              to="/admin"
              className="flex items-center gap-2.5 h-9.5 py-1 hover:opacity-90 transition-opacity"
            >
              <span className="text-white font-light italic text-xl leading-none">{appName}</span>
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center">
            
            {/* Notification Bell */}
            <button
              type="button"
              className="relative h-9 w-9 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
              aria-label={hasNotifications ? `${notificationCount} unread notifications` : "Notifications"}
            >
              <img src={bellIcon} alt="" aria-hidden="true" className="h-5 w-5" />
              {hasNotifications && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-[#020D12]" />
              )}
            </button>

            {/* Divider */}
            <div className="mx-4 h-11 w-px rounded-full bg-[#FFFFFF33]" />

            {/* Profile Section */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-3 rounded-full px-2 py-1.5 hover:bg-white/10 transition-colors"
                aria-label="User menu"
                aria-haspopup="true"
                aria-expanded={menuOpen}
              >
                {/* Name & Role */}
                <div className="hidden sm:flex flex-col items-start justify-center w-31.25 h-10.5 text-left">
                  <span className="block text-white text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis w-full">
                    {user.name}
                  </span>
                  <span className="block text-white/60 text-xs whitespace-nowrap overflow-hidden text-ellipsis w-full">
                    {user.role}
                  </span>
                </div>

                {/* Avatar */}
                <div className="relative">
                  <div
                    className="h-9 w-9 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                    style={{ backgroundColor: user.avatarColor ?? "#0AADA6" }}
                  >
                    {user.initials}
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#020D12]" />
                </div>

                {/* Chevron */}
                <img
                  src={chevronIcon}
                  alt=""
                  aria-hidden="true"
                  className={`h-4 w-4 opacity-70 transition-transform duration-200 ${menuOpen ? "rotate-180" : "rotate-0"}`}
                />
              </button>

              {/* Dropdown Menu */}
              {menuOpen && (
                <ul
                  role="menu"
                  className="absolute right-0 mt-2 w-44 max-w-[calc(100vw-2rem)] bg-white border border-gray-100 rounded-xl shadow-xl py-1 z-50 dropdown-slide-down"
                >
                  {MENU_ITEMS.map((item) => (
                    <li key={item} role="none">
                      <button
                        type="button"
                        role="menuitem"
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          item === "Sign out"
                            ? "text-red-500 hover:bg-red-50"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                        onClick={() => handleMenuItemClick(item)}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Logout Modal */}
      {logoutModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 px-4 backdrop-blur-[2px]">
          <div className="w-full max-w-[500px] rounded-[24px] bg-white px-6 py-7 sm:px-7 sm:py-8 shadow-[0_24px_64px_rgba(16,24,40,0.18)]">
            
            {/* Logout Modal Icon */}
            <div className="mb-6 flex items-center justify-start">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FEECEC]">
                <img
                  src={logoutIcon}
                  alt="Logout"
                  className="h-7 w-7"
                />
              </div>
            </div>

            {/* Logout Modal Content */}
            <div className="mb-8">
              <h2 className="text-[32px] leading-[40px] font-semibold tracking-[-0.02em] text-[#101828]">
                Log out
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#667085]">
                You are about to log out of the platform, do you wish to proceed?
              </p>
            </div>

            {/* Logout Modal Actions */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCloseLogoutModal}
                className="h-12 rounded-[12px] border border-[#D0D5DD] bg-white px-4 text-sm font-semibold text-[#344054] transition-colors hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleProceedToLogout}
                className="h-12 rounded-[12px] bg-[#D92D20] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Proceed to log out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};