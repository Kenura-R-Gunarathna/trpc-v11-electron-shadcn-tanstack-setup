// src\renderer\src\routes\students.tsx

import { createFileRoute } from '@tanstack/react-router'
import { routeConfig } from '@renderer/routes'

const config = routeConfig.permissions

export const Route = createFileRoute(config.path)({
  component: Permissions,
  staticData: {
    title: config.title,
    description: config.description,
    icon: config.icon,
    group: config.group,
    groupOrder: config.groupOrder
  }
})

function Permissions(): React.JSX.Element {
  return <div className="p-2">Hello from Permissions!</div>
}
