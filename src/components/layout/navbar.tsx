'use client';

import Link from 'next/link';
import { Search, Bell, ChevronDown, LogOut, User as UserIcon, Settings } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger, } from '../ui/dropdown-menu';
import { useAuth } from '@/src/lib/auth-context';

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="h-14 border-b border-[#1a1a1a] bg-[#0a0a0a]/80 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-3 flex-1">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
          <input
            type="text"
            placeholder="Buscar..."
            className="w-full h-9 pl-9 pr-4 rounded-lg bg-[#111] border border-[#2b2b2b] text-sm text-white placeholder:text-[#666] focus:outline-none focus:border-[#E11D48]/50 focus:ring-1 focus:ring-[#E11D48]/20 transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#666] bg-[#1a1a1a] px-1.5 py-0.5 rounded border border-[#2b2b2b]">⌘K</kbd>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="relative w-9 h-9 rounded-lg flex items-center justify-center text-[#999] hover:text-white hover:bg-[#ffffff08] transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E11D48] rounded-full" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger >
            <div className="flex items-center gap-2 h-9 px-2 rounded-lg hover:bg-[#ffffff08] transition-colors">
              <div className="w-7 h-7 rounded-full bg-[#E11D48]/20 flex items-center justify-center text-[#E11D48] text-xs font-medium">
                {user?.name?.[0]?.toUpperCase() ?? 'U'}
              </div>
              {user?.name && <span className="text-sm text-[#ccc] hidden sm:block">{user.name}</span>}
              <ChevronDown className="w-3 h-3 text-[#666]" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 bg-[#111] border-[#2b2b2b]">
            <DropdownMenuItem >
              <Link href="/profile" className="flex items-center gap-2 text-[#ccc] cursor-pointer">
                <UserIcon className="w-4 h-4" /> Perfil
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem >
              <Link href="/settings" className="flex items-center gap-2 text-[#ccc] cursor-pointer">
                <Settings className="w-4 h-4" /> Configuración
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-[#2b2b2b]" />
            <DropdownMenuItem onClick={logout} className="flex items-center gap-2 text-[#E11D48] cursor-pointer focus:text-[#E11D48]">
              <LogOut className="w-4 h-4" /> Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}