import { createContext, useContext } from "react"

export type ShellUserContext = {
  userId?: string
  orgId?: string
  role?: string
  [key: string]: unknown
}

export type MiniAppNavItem = {
  key: string
  label: string
  path: string
  icon?: string
}

export type ShellBridge = {
  setNavItems: (appCode: string, navItems: MiniAppNavItem[]) => void
  clearNavItems: (appCode: string) => void
}

export type ShellLayoutContext = {
  navigationOwner?: string
  sidebarMode?: string
}

export type ShellIntegrationContext = {
  appCode?: string
  layoutContext?: ShellLayoutContext
  shellBridge?: ShellBridge
  userContext?: ShellUserContext
  token?: string
  correlationId?: string
  returnUrl?: string
}

export function isHostRenderedNavigation(context: ShellIntegrationContext) {
  return (
    window.__POWERED_BY_QIANKUN__ ||
    context.layoutContext?.sidebarMode === "host-rendered"
  )
}

const IntegrationContext = createContext<ShellIntegrationContext>({})

export const IntegrationContextProvider = IntegrationContext.Provider

export function useIntegrationContext() {
  return useContext(IntegrationContext)
}

export function logIntegrationContext(context: ShellIntegrationContext) {
  const { appCode, correlationId, layoutContext, returnUrl, userContext } =
    context

  if (!appCode && !correlationId && !layoutContext && !returnUrl && !userContext)
    return

  console.info("[Todo Manager] Shell integration context", {
    appCode,
    correlationId,
    sidebarMode: layoutContext?.sidebarMode,
    returnUrl,
    userId: userContext?.userId,
    orgId: userContext?.orgId,
    role: userContext?.role,
  })
}
