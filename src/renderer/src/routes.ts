// src/renderer/src/config/routes.ts

import {
  IconHome,
  IconMan,
  IconHelp,
  IconSearch,
  IconSettings,
  IconChalkboardTeacher,
  IconDashboard,
  IconChecklist,
  IconUsers,
  IconBriefcase
} from '@tabler/icons-react'
import type { RouteMetadata } from '@renderer/types/navigation'

export interface RouteConfig extends RouteMetadata {
  path: string
}

export const routeConfig = {
  dashboard: {
    path: '/',
    title: 'Dashboard',
    description: 'Your main dashboard',
    icon: IconDashboard,
    group: 'main',
    groupOrder: 1
  },
  students: {
    path: '/students',
    title: 'Students',
    description: 'Manage your students',
    icon: IconMan,
    group: 'main',
    groupOrder: 2
  },
  teachers: {
    path: '/teachers',
    title: 'Teachers',
    description: 'Manage your teachers',
    icon: IconChalkboardTeacher,
    group: 'main',
    groupOrder: 3
  },
  classes: {
    path: '/classes',
    title: 'Classes',
    description: 'Manage your classes',
    icon: IconHome,
    group: 'main',
    groupOrder: 4
  },
  users: {
    path: '/users',
    title: 'Users',
    description: 'Manage your users',
    icon: IconUsers,
    group: 'auth',
    groupOrder: 1
  },
  permissions: {
    path: '/permissions',
    title: 'Permissions',
    description: 'Manage user permissions',
    icon: IconChecklist,
    group: 'auth',
    groupOrder: 2
  },
  roles: {
    path: '/roles',
    title: 'Roles',
    description: 'Manage user roles',
    icon: IconBriefcase,
    group: 'auth',
    groupOrder: 3
  },
  search: {
    path: '/search',
    title: 'Search',
    description: 'Search for documents and resources',
    icon: IconSearch,
    group: 'secondary',
    groupOrder: 1
  },
  help: {
    path: '/help',
    title: 'Help',
    description: 'Get help and support for your account',
    icon: IconHelp,
    group: 'secondary',
    groupOrder: 2
  },
  settings: {
    path: '/settings',
    title: 'Settings',
    description: 'Manage your account settings',
    icon: IconSettings,
    group: 'secondary',
    groupOrder: 3
  }
} as const satisfies Record<string, RouteConfig>

// Export all routes as array for sidebar
export const allRoutes = Object.values(routeConfig)
