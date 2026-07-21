import { Link, useRouterState } from "@tanstack/react-router"
import { CloudSun, LayoutDashboard, ListTodo } from "lucide-react"

import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/tasks", label: "Tasks", icon: ListTodo },
  { to: "/weather", label: "Weather", icon: CloudSun },
] as const

export function AppSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  return (
    <aside className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="p-4">
        <div className="flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <ListTodo className="size-5" />
          </div>
          <div className="min-w-0 xl:block">
            <p className="font-semibold">Todo Manager</p>
            <p className="text-xs text-sidebar-foreground/65">
              Productivity board
            </p>
          </div>
        </div>
      </div>
      <Separator />
      <nav className="grid gap-1 p-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.to
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground/75 transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                active && "bg-sidebar-accent text-sidebar-accent-foreground"
              )}
            >
              <Icon className="size-4" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
