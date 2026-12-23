import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/login_page/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/login_page/"!</div>
}
