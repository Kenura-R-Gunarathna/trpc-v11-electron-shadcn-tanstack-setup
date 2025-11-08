// src/renderer/src/routes/settings.tsx

import { createFileRoute } from '@tanstack/react-router'
import { routeConfig } from '@renderer/routes'

const config = routeConfig.settings

export const Route = createFileRoute(config.path)({
  component: Index,
  staticData: {
    title: config.title,
    description: config.description,
    icon: config.icon,
    group: config.group,
    groupOrder: config.groupOrder
  }
})

function Index(): React.JSX.Element {
  return (
    <div className="p-2">
      <h3>Settings Page</h3>
    </div>
  )
}
