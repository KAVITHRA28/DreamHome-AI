"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { DreamHomeLogo } from "@/components/brand/DreamHomeLogo";
import {
  LayoutDashboard,
  PlusCircle,
  FolderKanban,
  User,
  LogOut,
  Menu,
  X,
  Compass,
} from "lucide-react";

export const DashboardNav: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      active: pathname === "/dashboard",
    },
    {
      name: "Create New Plan",
      href: "/wizard",
      icon: PlusCircle,
      active: pathname === "/wizard",
      highlight: true,
    },
    {
      name: "My Projects",
      href: "/projects",
      icon: FolderKanban,
      active: pathname === "/projects",
    },
    {
      name: "Profile",
      href: "/profile",
      icon: User,
      active: pathname === "/profile",
    },
  ];

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const getInitials = (name?: string) => {
    if (!name) return "DH";
    return name
      .split(" ")
      .map((n) => n[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <nav className="sticky top-0 z-40 bg-[#0f131a]/95 backdrop-blur-md border-b border-[#222a38] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center gap-2 group">
              <DreamHomeLogo size="sm" showText={true} />
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1.5 lg:gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      item.active
                        ? "bg-[#2563EB] text-white shadow-md shadow-blue-600/25"
                        : item.highlight
                        ? "text-[#F59E0B] hover:text-amber-300 hover:bg-[#F59E0B]/10 border border-[#F59E0B]/25"
                        : "text-slate-300 hover:text-white hover:bg-[#1a2230]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: User Profile & Logout */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/profile"
              className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl hover:bg-[#18202c] border border-transparent hover:border-[#2a3445] transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#2563EB] to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                {getInitials(user?.name)}
              </div>
              <div className="text-left">
                <div className="text-xs font-semibold text-white truncate max-w-[120px]">
                  {user?.name || "User"}
                </div>
                <div className="text-[10px] text-slate-400 capitalize">
                  {user?.role || "Homeowner"}
                </div>
              </div>
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-rose-500/20 hover:border-rose-500/40 rounded-xl transition-all cursor-pointer"
              title="Logout from DreamHome AI"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-[#1a2230] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#111622] border-b border-[#252f40] px-4 pt-3 pb-5 space-y-2 animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  item.active
                    ? "bg-[#2563EB] text-white shadow-md shadow-blue-600/25"
                    : "text-slate-300 hover:text-white hover:bg-[#18202e]"
                }`}
              >
                <Icon className="w-4 h-4 text-[#F59E0B]" />
                <span>{item.name}</span>
              </Link>
            );
          })}

          <div className="pt-3 border-t border-[#252f40] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#2563EB] text-white flex items-center justify-center text-xs font-bold">
                {getInitials(user?.name)}
              </div>
              <span className="text-xs font-medium text-white truncate max-w-[150px]">
                {user?.name}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

