import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import type { Root } from "react-dom/client"
import { RouterProvider } from "@tanstack/react-router"
import { toast } from "sonner"

import {
  IntegrationContextProvider,
  isHostRenderedNavigation,
  logIntegrationContext,
} from "@/integration-context"
import type {
  MiniAppNavItem,
  ShellIntegrationContext,
} from "@/integration-context"
import { getRouter } from "@/router"
import "@/styles.css"

type QiankunMountProps = ShellIntegrationContext & {
  container?: Element | DocumentFragment
}

declare global {
  interface Window {
    __POWERED_BY_QIANKUN__?: boolean
    bootstrap?: (props?: QiankunMountProps) => Promise<void>
    mount?: (props?: QiankunMountProps) => Promise<void>
    unmount?: (props?: QiankunMountProps) => Promise<void>
    todoApp?: {
      bootstrap: (props?: QiankunMountProps) => Promise<void>
      mount: (props?: QiankunMountProps) => Promise<void>
      unmount: (props?: QiankunMountProps) => Promise<void>
    }
  }
}

const STANDALONE_BASENAME = "/"
const QIANKUN_BASENAME = "/apps/todo"
const TODO_APP_CODE = "todo"
const TODO_NAV_ITEMS: MiniAppNavItem[] = [
  { key: "todo-dashboard", label: "Dashboard", path: "/apps/todo", icon: "D" },
  { key: "todo-tasks", label: "Tasks", path: "/apps/todo/tasks", icon: "T" },
  {
    key: "todo-weather",
    label: "Weather",
    path: "/apps/todo/weather",
    icon: "W",
  },
]

let reactRoot: Root | null = null

function getRootElement(container?: Element | DocumentFragment) {
  const rootElement = container
    ? container.querySelector("#root")
    : document.querySelector("#root")

  if (!rootElement) {
    throw new Error("Root element #root was not found.")
  }

  return rootElement
}

function renderApp(props: QiankunMountProps = {}) {
  const rootElement = getRootElement(props.container)
  const integrationContext: ShellIntegrationContext = {
    appCode: props.appCode,
    layoutContext: props.layoutContext,
    shellBridge: props.shellBridge,
    userContext: props.userContext,
    token: props.token,
    correlationId: props.correlationId,
    returnUrl: props.returnUrl,
  }
  const basename = isHostRenderedNavigation(integrationContext)
    ? QIANKUN_BASENAME
    : STANDALONE_BASENAME
  const router = getRouter(basename)

  logIntegrationContext(integrationContext)

  reactRoot?.unmount()
  reactRoot = createRoot(rootElement)
  reactRoot.render(
    <StrictMode>
      <IntegrationContextProvider value={integrationContext}>
        <RouterProvider router={router} />
      </IntegrationContextProvider>
    </StrictMode>
  )
}

export async function bootstrap() {
  console.info("[Todo Manager] bootstrap")
}

export async function mount(props: QiankunMountProps = {}) {
  props.shellBridge?.setNavItems(TODO_APP_CODE, TODO_NAV_ITEMS)
  renderApp(props)
}

export async function unmount(props: QiankunMountProps = {}) {
  props.shellBridge?.clearNavItems(TODO_APP_CODE)
  toast.dismiss()
  reactRoot?.unmount()
  reactRoot = null
}

const qiankunLifeCycles = {
  bootstrap,
  mount,
  unmount,
}

Object.assign(window, qiankunLifeCycles)
window.todoApp = qiankunLifeCycles

if (!window.__POWERED_BY_QIANKUN__) {
  renderApp()
}
