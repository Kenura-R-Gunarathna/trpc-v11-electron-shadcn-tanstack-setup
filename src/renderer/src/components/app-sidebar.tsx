'use client'

import * as React from 'react'
import { IconInnerShadowTop } from '@tabler/icons-react'
import { NavDocuments } from '@renderer/components/nav-documents'
import { NavMain } from '@renderer/components/nav-main'
import { NavSecondary } from '@renderer/components/nav-secondary'
import { NavUser } from '@renderer/components/nav-user'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@renderer/components/ui/sidebar'
import { allRoutes } from '@renderer/routes'
import type { NavItem } from '@renderer/types/navigation'

const staticData = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg'
  },
  navMain: [] as NavItem[],
  auth: [] as NavItem[],
  navSecondary: [] as NavItem[]
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>): React.JSX.Element {
  // Group routes by their group property
  const groupedRoutes = React.useMemo(() => {
    return allRoutes.reduce<Record<string, typeof allRoutes>>((acc, route) => {
      if (!acc[route.group]) {
        acc[route.group] = []
      }
      acc[route.group].push(route)
      return acc
    }, {})
  }, [])

  // Convert to NavItem format
  const routeNav = React.useMemo(
    () => ({
      navMain: (groupedRoutes.main || [])
        .sort((a, b) => a.groupOrder - b.groupOrder)
        .map((route) => ({
          title: route.title,
          url: route.path,
          icon: route.icon,
          groupOrder: route.groupOrder,
          isActive: false
        })),
      auth: (groupedRoutes.auth || [])
        .sort((a, b) => a.groupOrder - b.groupOrder)
        .map((route) => ({
          title: route.title,
          url: route.path,
          icon: route.icon,
          groupOrder: route.groupOrder,
          isActive: false
        })),
      navSecondary: (groupedRoutes.secondary || [])
        .sort((a, b) => a.groupOrder - b.groupOrder)
        .map((route) => ({
          title: route.title,
          url: route.path,
          icon: route.icon,
          groupOrder: route.groupOrder,
          isActive: false
        }))
    }),
    [groupedRoutes]
  )

  // Merge and sort helper function
  const mergeAndSort = (target: NavItem[], source: NavItem[]): void => {
    target.push(...source)
    target.sort((a, b) => a.groupOrder - b.groupOrder)
  }

  mergeAndSort(routeNav.navMain, staticData.navMain)
  mergeAndSort(routeNav.auth, staticData.auth)
  mergeAndSort(routeNav.navSecondary, staticData.navSecondary)

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:!p-1.5">
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">KRAG Tech</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={routeNav.navMain} />
        <NavDocuments items={routeNav.auth} maxVisible={6} />
        <NavSecondary items={routeNav.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={staticData.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
