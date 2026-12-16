"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import type { ReactNode } from "react"
import type { DialogProps } from "@/components/portfolio-dialogs"

export function ProjectsModal({ isOpen, onClose, onCloseAutoFocus, children }: DialogProps & { children: ReactNode }) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) onClose() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="portfolio-dialog-overlay" />
        <Dialog.Content className="portfolio-project-dialog portfolio-modal" onCloseAutoFocus={onCloseAutoFocus}>
          <header>
            <Dialog.Title>All projects</Dialog.Title>
            <Dialog.Description className="sr-only">Project summaries, technologies and source links.</Dialog.Description>
            <Dialog.Close className="portfolio-dialog-close" aria-label="Close projects"><X size={19} aria-hidden="true" /></Dialog.Close>
          </header>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
