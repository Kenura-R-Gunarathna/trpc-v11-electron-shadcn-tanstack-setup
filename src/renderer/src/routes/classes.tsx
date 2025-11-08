// src\renderer\src\routes\classes.tsx

import { createFileRoute } from '@tanstack/react-router'
import { routeConfig } from '@renderer/routes'

const config = routeConfig.classes

export const Route = createFileRoute(config.path)({
  component: Class,
  staticData: {
    title: config.title,
    description: config.description,
    icon: config.icon,
    group: config.group,
    groupOrder: config.groupOrder
  }
})

function Class(): React.JSX.Element {
  return <div className="p-2">Hello from Classes!</div>
}
