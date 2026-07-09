'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarGroup, SidebarGroupLabel, SidebarGroupContent,
  SidebarMenu, SidebarMenuItem, SidebarMenuButton,
} from '../ui/sidebar';
import { navGroups } from '@/src/lib/nav-groups';

export function AppNavigation() {
  const pathname = usePathname();
  const isActive = (path: string) => (path === '/' ? pathname === '/' : pathname.startsWith(path));

  return (
    <>
      {navGroups.map((group) => (
        <SidebarGroup key={group.label}>
          <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton
                    isActive={isActive(item.path)}
                    tooltip={item.disabled ? `${item.label} (próximamente)` : item.label}
                    disabled={item.disabled}
                    className={item.disabled ? 'opacity-40  cursor-not-allowed pointer-events-none' : undefined}
                    render={
                      item.disabled ? (
                        <span>
                          <item.icon />
                          <span>{item.label}</span>
                        </span>
                      ) : (
                        <Link href={item.path}>
                          <item.icon />
                          <span>{item.label}</span>
                        </Link>
                      )
                    }
                  />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
}