import { Button } from './ui/button'
import { Separator } from './ui/separator'
import { SidebarTrigger } from './ui/sidebar'
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from './ui/breadcrumb'
import { useMatches } from '@tanstack/react-router'
import type { NavigationItem } from '@renderer/types/navigation'
import { hasRequiredStaticData } from '@renderer/lib/utils'

export function SiteHeader(): React.JSX.Element {
  const matches = useMatches()
  const navigationItems: NavigationItem[] = matches.filter(hasRequiredStaticData).map((match) => ({
    ...match.staticData, // Spread all RouteMetadata properties
    path: match.pathname
  }))

  const currentItem = navigationItems[navigationItems.length - 1]
  const pageTitle = currentItem ? currentItem.title : 'Unknown Page'

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>{pageTitle}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" asChild size="sm" className="hidden sm:flex">
            <a
              href="https://cloud.my-monorepo.krag.lk"
              rel="noopener noreferrer"
              target="_blank"
              className="dark:text-foreground"
            >
              Cloud
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
