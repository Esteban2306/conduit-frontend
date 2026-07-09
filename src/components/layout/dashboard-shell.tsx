'use client';

import { useState } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
} from '../ui/sidebar';
import { Navbar } from './navbar';
import { AppNavigation } from '../shared/app-navigation';
import logoConduit from '../../../public/client/logo_conduit_light.png'

import Image from 'next/image';

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <SidebarProvider
      open={!collapsed}
      onOpenChange={(open) => setCollapsed(!open)}
    >
      <Sidebar collapsible="icon" className="bg-[#0a0a0a] border-[#1a1a1a]">
        <SidebarHeader className='bg-[#090909]'>
          <Image src={logoConduit} alt='Logo Conduit'/>
        </SidebarHeader>
        <SidebarContent className='bg-[#090909] text-white'>
          <AppNavigation />
        </SidebarContent>
      </Sidebar>

      <SidebarInset className="bg-[#090909]">
        <Navbar/>
        <main className="flex-1 p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}