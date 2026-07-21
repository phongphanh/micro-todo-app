import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import type { Root } from "react-dom/client"
import { RouterProvider } from "@tanstack/react-router"
import { toast } from "sonner"

import {
  IntegrationContextProvider,
  logIntegrationContext,
} from "@/integration-context"
import type { ShellIntegrationContext } from "@/integration-context"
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
  const isQiankun = window.__POWERED_BY_QIANKUN__
  const rootElement = getRootElement(props.container)
  const basename = isQiankun ? QIANKUN_BASENAME : STANDALONE_BASENAME
  const router = getRouter(basename)
  const integrationContext: ShellIntegrationContext = {
    appCode: props.appCode,
    userContext: props.userContext,
    token: props.token,
    correlationId: props.correlationId,
    returnUrl: props.returnUrl,
  }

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
  renderApp(props)
}

export async function unmount(_props: QiankunMountProps = {}) {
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
