"use client";

import { Menu } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { getSession } from "@/lib/db/mock-db";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const session = getSession();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between h-full px-4 lg:pl-72">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Spacer for mobile */}
        <div className="lg:hidden" />

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          {session && (
            <div className="hidden sm:block text-sm">
              <p className="font-medium text-gray-900">
                {session.name}
              </p>
              <p className="text-xs text-gray-600">
                {session.email}
              </p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

