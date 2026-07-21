import { AppHeader } from "@/components/layout/app-header"
import { AppSidebar } from "@/components/layout/app-sidebar"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-background">
      <AppHeader />
      <div className="lg:grid lg:grid-cols-[16rem_1fr] xl:grid-cols-[18rem_1fr]">
        <div className="sticky top-0 hidden h-svh border-r bg-sidebar lg:block">
          <AppSidebar />
        </div>
        <main className="min-w-0 p-4 md:p-6">{children}</main>
      </div>
    </div>
  )
}
