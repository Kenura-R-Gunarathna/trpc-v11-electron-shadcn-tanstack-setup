import { IconCirclePlusFilled } from '@tabler/icons-react'
import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { allRoutes } from '@renderer/routes'

import { Button } from './ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from './ui/sheet'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from './ui/sidebar'

const quickCreateItems = allRoutes
  .filter((route) => route.group !== 'secondary')
  .map((route) => ({
    title: route.title,
    description: route.description,
    url: route.path
  }))

export function NavMain({
  items
}: {
  items: {
    title: string
    url: string
    icon?: React.ComponentType
  }[]
}): React.JSX.Element {
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <SidebarMenuButton
                  tooltip="Quick Create"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
                >
                  <IconCirclePlusFilled />
                  <span>Quick Create</span>
                </SidebarMenuButton>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto pb-6">
                <SheetHeader>
                  <SheetTitle>Quick Create</SheetTitle>
                  <SheetDescription>Choose what you&apos;d like to create</SheetDescription>
                </SheetHeader>
                <div className="space-y-2 mx-3">
                  {quickCreateItems.map((item) => (
                    <Button
                      key={item.title}
                      variant="outline"
                      className="w-full justify-start text-left h-auto py-3"
                      asChild
                    >
                      <Link to={item.url} onClick={() => setSheetOpen(false)}>
                        <div className="flex flex-col items-start gap-1">
                          <span className="font-medium">{item.title}</span>
                          <span className="text-xs text-muted-foreground">{item.description}</span>
                        </div>
                      </Link>
                    </Button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild tooltip={item.title}>
                <Link
                  to={item.url}
                  activeOptions={{ exact: item.url === '/' }}
                  activeProps={{
                    className: 'font-medium'
                  }}
                >
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
