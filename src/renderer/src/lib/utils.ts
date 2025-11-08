// src\renderer\src\lib\utils.ts

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { NavItem, RouteMetadata } from '@renderer/types/navigation'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export async function convertImageToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// Merge and sort helper function
export const mergeAndSort = (target: NavItem[], source: NavItem[]): void => {
  target.push(...source)
  target.sort((a, b) => a.groupOrder - b.groupOrder)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function hasRequiredStaticData(match: any): match is typeof match & {
  staticData: RouteMetadata
} {
  return !!(
    match.staticData?.title &&
    match.staticData?.group &&
    match.staticData?.icon &&
    match.staticData?.description &&
    match.staticData?.groupOrder !== undefined
  )
}

// Helper function to recursively collect all routes from the route tree
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function collectAllRoutes(route: any, routes: any[] = []): any[] {
  if (route.staticData) {
    routes.push(route)
  }
  if (route.children) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    route.children.forEach((child: any) => collectAllRoutes(child, routes))
  }
  return routes
}
