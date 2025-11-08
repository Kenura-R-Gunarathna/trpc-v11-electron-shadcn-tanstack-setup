// src/types/navigation.ts (or at the top of your __root.tsx)
import type { IconProps, Icon } from '@tabler/icons-react'
import React from 'react'

export interface RouteMetadata {
  title: string
  description: string
  icon: React.ForwardRefExoticComponent<IconProps & React.RefAttributes<Icon>>
  group: 'main' | 'secondary' | 'auth'
  groupOrder: number
}

export type NavigationItem = RouteMetadata & {
  path: string
}

export interface NavItem {
  title: string
  url: string
  icon?: React.ComponentType
  isActive?: boolean
  groupOrder: number
  items?: {
    title: string
    url: string
  }[]
}
