// src\renderer\src\routes\teachers.tsx

import { createFileRoute } from '@tanstack/react-router'
import { routeConfig } from '@renderer/routes'

const config = routeConfig.teachers

export const Route = createFileRoute(config.path)({
  component: Teacher,
  staticData: {
    title: config.title,
    description: config.description,
    icon: config.icon,
    group: config.group,
    groupOrder: config.groupOrder
  }
})

function Teacher(): React.JSX.Element {
  return <div className="p-2">Hello from Teachers!</div>
}
