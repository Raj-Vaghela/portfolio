"use client"

import dynamic from "next/dynamic"
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PortfolioActionsProvider, type PortfolioActions, type PortfolioDialog } from "@/components/portfolio-actions"
import { whenIdleAfterLoad } from "@/lib/idle"

export interface DialogProps {
  isOpen: boolean
  onClose: () => void
  onCloseAutoFocus: (event: Event) => void
}

// Dialogs are not part of the first page load. Their code is fetched when the
// browser is idle, or earlier when a visitor points at or focuses a trigger.
const loaders = {
  contact: () => import("@/components/contact-modal"),
  chat: () => import("@/components/chat-modal"),
  projects: () => import("@/components/projects-modal"),
} satisfies Record<PortfolioDialog, () => Promise<unknown>>

const ContactModal = dynamic(() => loaders.contact().then((module) => module.ContactModal), { ssr: false })
const ChatModal = dynamic(() => loaders.chat().then((module) => module.ChatModal), { ssr: false })
const ProjectsModal = dynamic(() => loaders.projects().then((module) => module.ProjectsModal), { ssr: false })

function preload(dialog: PortfolioDialog) {
  loaders[dialog]().catch(() => {
    // A failed prefetch is retried when the dialog opens.
  })
}

interface PortfolioDialogsProps {
  /** Server-rendered project list shown in the "All projects" dialog. */
  projects: ReactNode
  children: ReactNode
}

export function PortfolioDialogs({ projects, children }: PortfolioDialogsProps) {
  const [active, setActive] = useState<PortfolioDialog | null>(null)
  // A dialog stays mounted after its first use, so the chat keeps its history.
  const [used, setUsed] = useState<ReadonlySet<PortfolioDialog>>(() => new Set())
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => whenIdleAfterLoad(() => {
    for (const dialog of Object.keys(loaders) as PortfolioDialog[]) preload(dialog)
  }, 5000), [])

  const actions = useMemo<PortfolioActions>(() => ({
    open(dialog, trigger) {
      returnFocus.current = trigger ?? null
      setUsed((current) => current.has(dialog) ? current : new Set(current).add(dialog))
      setActive(dialog)
    },
    preload,
  }), [returnFocus])

  const dialogProps = (dialog: PortfolioDialog): DialogProps => ({
    isOpen: active === dialog,
    onClose: () => setActive(null),
    onCloseAutoFocus(event) {
      event.preventDefault()
      returnFocus.current?.focus({ preventScroll: true })
    },
  })

  return (
    <PortfolioActionsProvider value={actions}>
      {children}
      {used.has("contact") && <ContactModal {...dialogProps("contact")} />}
      {used.has("chat") && <ChatModal {...dialogProps("chat")} />}
      {used.has("projects") && <ProjectsModal {...dialogProps("projects")}>{projects}</ProjectsModal>}
    </PortfolioActionsProvider>
  )
}
