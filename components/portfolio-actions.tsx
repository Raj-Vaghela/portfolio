"use client"

import { createContext, use, type ComponentProps } from "react"

export type PortfolioDialog = "contact" | "chat" | "projects"

export interface PortfolioActions {
  /** Opens a dialog. Focus returns to `trigger` when it closes. */
  open: (dialog: PortfolioDialog, trigger?: HTMLElement) => void
  /** Starts downloading a dialog's code ahead of a likely click. */
  preload: (dialog: PortfolioDialog) => void
}

const PortfolioActionsContext = createContext<PortfolioActions | null>(null)

export const PortfolioActionsProvider = PortfolioActionsContext

export function usePortfolioActions() {
  const actions = use(PortfolioActionsContext)
  if (!actions) throw new Error("usePortfolioActions must be used inside <PortfolioDialogs>.")
  return actions
}

interface DialogButtonProps extends Omit<ComponentProps<"button">, "type" | "onClick"> {
  dialog: PortfolioDialog
}

/** A button that opens one of the portfolio dialogs. Usable from Server Components. */
export function DialogButton({ dialog, ...props }: DialogButtonProps) {
  const { open, preload } = usePortfolioActions()

  return (
    <button
      type="button"
      data-dialog={dialog}
      {...props}
      onPointerEnter={() => preload(dialog)}
      onFocus={() => preload(dialog)}
      onClick={(event) => open(dialog, event.currentTarget)}
    />
  )
}
