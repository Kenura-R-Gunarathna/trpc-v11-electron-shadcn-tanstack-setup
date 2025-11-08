// src/renderer/src/routes/search.tsx

import { createFileRoute } from '@tanstack/react-router'
import { routeConfig } from '@renderer/routes'

const config = routeConfig.search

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
      <h3>Search Page</h3>
    </div>
  )
}
