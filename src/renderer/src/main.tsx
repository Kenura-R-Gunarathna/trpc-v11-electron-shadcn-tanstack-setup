// src\renderer\src\main.tsx

import './assets/main.css'

import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { createTRPCProxyClient } from '@trpc/client'
import { ipcLink } from 'trpc-electron/renderer'
import type { AppRouter } from '../../main/router'

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export const trpc = createTRPCProxyClient<AppRouter>({
  links: [ipcLink()]
})

const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  )
}
