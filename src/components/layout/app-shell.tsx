import { AppHeader } from "@/components/layout/app-header"
import { AppSidebar } from "@/components/layout/app-sidebar"
import {
  isHostRenderedNavigation,
  useIntegrationContext,
} from "@/integration-context"

export function AppShell({ children }: { children: React.ReactNode }) {
  const integrationContext = useIntegrationContext()
  const { correlationId, userContext } = integrationContext
  const shellOwnsNavigation = isHostRenderedNavigation(integrationContext)

  return (
    <div className="min-h-svh bg-background">
      {shellOwnsNavigation ? null : <AppHeader />}
      <div
        className={
          shellOwnsNavigation
            ? "min-h-svh"
            : "lg:grid lg:grid-cols-[16rem_1fr] xl:grid-cols-[18rem_1fr]"
        }
      >
        {shellOwnsNavigation ? null : (
          <div className="sticky top-0 hidden h-svh border-r bg-sidebar lg:block">
            <AppSidebar />
          </div>
        )}
        <main className="min-w-0 p-4 md:p-6">
          <ShellDebugContext
            correlationId={correlationId}
            orgId={userContext?.orgId}
            role={userContext?.role}
            userId={userContext?.userId}
          />
          {children}
        </main>
      </div>
    </div>
  )
}

function ShellDebugContext({
  correlationId,
  orgId,
  role,
  userId,
}: {
  correlationId?: string
  orgId?: string
  role?: string
  userId?: string
}) {
  if (!userId && !orgId && !role && !correlationId) return null

  return (
    <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border bg-muted/45 px-3 py-2 text-xs text-muted-foreground">
      <span className="font-medium text-foreground">Shell context</span>
      {userId ? <span>User: {userId}</span> : null}
      {orgId ? <span>Org: {orgId}</span> : null}
      {role ? <span>Role: {role}</span> : null}
      {correlationId ? <span>Correlation: {correlationId}</span> : null}
    </div>
  )
}
