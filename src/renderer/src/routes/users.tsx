// src\renderer\src\routes\students.tsx

import { createFileRoute } from '@tanstack/react-router'
import { routeConfig } from '@renderer/routes'

const config = routeConfig.users

export const Route = createFileRoute(config.path)({
  component: User,
  staticData: {
    title: config.title,
    description: config.description,
    icon: config.icon,
    group: config.group,
    groupOrder: config.groupOrder
  }
})

function User(): React.JSX.Element {
  return <div className="p-2">Hello from Users!</div>
}
