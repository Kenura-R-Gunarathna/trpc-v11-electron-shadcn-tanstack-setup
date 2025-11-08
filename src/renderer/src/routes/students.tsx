// src\renderer\src\routes\students.tsx

import { createFileRoute } from '@tanstack/react-router'
import { routeConfig } from '@renderer/routes'

const config = routeConfig.students

export const Route = createFileRoute(config.path)({
  component: Student,
  staticData: {
    title: config.title,
    description: config.description,
    icon: config.icon,
    group: config.group,
    groupOrder: config.groupOrder
  }
})

function Student(): React.JSX.Element {
  return <div className="p-2">Hello from Students!</div>
}
