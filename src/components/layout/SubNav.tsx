import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import dashboardIcon from "../icons/pie-chart-01.svg";
import listingsIcon from "../icons/building-07.svg";
import analyticsIcon from "../icons/bar-chart-10.svg";
import transactionsIcon from "../icons/wallet-01.svg";
import usersIcon from "../icons/users-03.svg";
import supportIcon from "../icons/headphones-02.svg";
import announcementIcon from "../icons/announcement-03.svg";

type NavItem = {
  label: string;
  to: string;
  icon: string;
  matchPrefix?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", to: "/admin", icon: dashboardIcon },
  { label: "Listings", to: "/admin/listings", icon: listingsIcon, matchPrefix: true },
  { label: "Analytics", to: "/admin/analytics", icon: analyticsIcon, matchPrefix: true },
  { label: "Transactions", to: "/admin/transactions", icon: transactionsIcon, matchPrefix: true },
  { label: "User Management", to: "/admin/users", icon: usersIcon, matchPrefix: true },
  { label: "Support", to: "/admin/support", icon: supportIcon, matchPrefix: true },
  { label: "Announcement", to: "/admin/announcement", icon: announcementIcon, matchPrefix: true },
];

type Props = {
  mobileNavOpen: boolean;
  onClose: () => void;
};

export const SubNav: React.FC<Props> = ({ mobileNavOpen, onClose }) => {
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [underline, setUnderline] = useState({ left: 0, width: 0, ready: false });

  const activeKey = useMemo(() => {
    const path = location.pathname;
    if (path === "/admin") return "/admin";
    const match = NAV_ITEMS.find((i) => i.matchPrefix && path.startsWith(i.to));
    return match?.to ?? "/admin";
  }, [location.pathname]);

  const measure = () => {
    const container = containerRef.current;
    const activeEl = linkRefs.current[activeKey];
    if (!container || !activeEl) return;
    const containerRect = container.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    setUnderline({
      left: activeRect.left - containerRect.left,
      width: activeRect.width,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    measure();
  }, [activeKey]);

  useEffect(() => {
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeKey]);

  useEffect(() => {
    onClose();
  }, [location.pathname]);

  return (
    <>
      {/* Mobile and Tablet Dropdown */}
      <div
        className={`lg:hidden bg-white border-b border-gray-100 shadow-lg z-40 transition-all duration-500 ease-in-out overflow-hidden ${
          mobileNavOpen ? "max-h-125 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-4 py-2">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.to === "/admin"
                ? location.pathname === "/admin"
                : item.matchPrefix && location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/admin"}
                className={() =>
                  [
                    "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors",
                    isActive
                      ? "text-[#3B82F6] bg-[#3B82F6]/5"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900",
                  ].join(" ")
                }
              >
                <img src={item.icon} alt="" aria-hidden="true" className="h-4 w-4 opacity-80" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Desktop Nav (Only Large Screens) */}
      <nav className="hidden lg:block w-full bg-white border-b border-gray-100">
        <div className="px-4 sm:px-8 lg:px-14 overflow-x-auto">
          <div
            ref={containerRef}
            className="relative flex items-center gap-7 h-12 whitespace-nowrap"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/admin"}
                ref={(el) => {
                  linkRefs.current[item.to] = el;
                }}
                className={({ isActive }) =>
                  [
                    "relative flex items-center gap-2 text-sm font-medium h-12 transition-colors",
                    isActive || (item.matchPrefix && location.pathname.startsWith(item.to))
                      ? "text-[#3B82F6]"
                      : "text-gray-700 hover:text-gray-900",
                  ].join(" ")
                }
              >
                <img src={item.icon} alt="" aria-hidden="true" className="h-4 w-4 opacity-80" />
                <span className="whitespace-nowrap">{item.label}</span>
              </NavLink>
            ))}

            {/* Moving underline */}
            <span
              className="absolute bottom-0 h-0.5 bg-[#3B82F6] transition-[left,width] duration-300 ease-in-out"
              style={{
                left: underline.left,
                width: underline.width,
                opacity: underline.ready ? 1 : 0,
              }}
            />
          </div>
        </div>
      </nav>
    </>
  );
};