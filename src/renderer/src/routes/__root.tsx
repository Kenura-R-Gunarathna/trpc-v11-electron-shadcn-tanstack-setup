// src\renderer\src\routes\__root.tsx

import { SidebarInset, SidebarProvider } from '@renderer/components/ui/sidebar'
import { SiteHeader } from '@renderer/components/site-header'
import { AppSidebar } from '@renderer/components/app-sidebar'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import type { RouteMetadata } from '@renderer/types/navigation'
import React from 'react'

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption extends Partial<RouteMetadata> {}
}

const App = (): React.JSX.Element => (
  <SidebarProvider
    style={
      {
        '--sidebar-width': 'calc(var(--spacing) * 72)',
        '--header-height': 'calc(var(--spacing) * 12)'
      } as React.CSSProperties
    }
  >
    <AppSidebar variant="inset" />
    <SidebarInset>
      <SiteHeader />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <Outlet />
            <TanStackRouterDevtools />
          </div>
        </div>
      </div>
    </SidebarInset>
  </SidebarProvider>
)

export const Route = createRootRoute({
  component: App,
  notFoundComponent: () => <div>404 Not Found</div>
})
