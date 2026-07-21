import { createContext, useContext } from "react"

export type ShellUserContext = {
  userId?: string
  orgId?: string
  role?: string
  [key: string]: unknown
}

export type ShellIntegrationContext = {
  appCode?: string
  userContext?: ShellUserContext
  token?: string
  correlationId?: string
  returnUrl?: string
}

const IntegrationContext = createContext<ShellIntegrationContext>({})

export const IntegrationContextProvider = IntegrationContext.Provider

export function useIntegrationContext() {
  return useContext(IntegrationContext)
}

export function logIntegrationContext(context: ShellIntegrationContext) {
  const { appCode, correlationId, returnUrl, userContext } = context

  if (!appCode && !correlationId && !returnUrl && !userContext) return

  console.info("[Todo Manager] Shell integration context", {
    appCode,
    correlationId,
    returnUrl,
    userId: userContext?.userId,
    orgId: userContext?.orgId,
    role: userContext?.role,
  })
}
