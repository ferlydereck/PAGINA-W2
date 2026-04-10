import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"

export function Dialog({ children, ...props }) {
  return (
    <DialogPrimitive.Root {...props}>
      {children}
    </DialogPrimitive.Root>
  )
}

export function DialogTrigger({ className, ...props }) {
  return (
    <DialogPrimitive.Trigger className={className} {...props} />
  )
}

export function DialogPortal({ className, ...props }) {
  return (
    <DialogPrimitive.Portal className={className} {...props} />
  )
}

export function DialogOverlay({ className, ...props }) {
  return (
    <DialogPrimitive.Overlay className={`fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-200 ${className || ""}`} {...props} />
  )
}

export function DialogContent({ className, ...props }) {
  return (
    <DialogPrimitive.Content className={`fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-200 ${className || ""}`} {...props} />
  )
}

export function DialogHeader({ className, ...props }) {
  return (
    <div className={`flex flex-col space-y-1.5 text-center sm:text-left ${className || ""}`} {...props} />
  )
}

export function DialogFooter({ className, ...props }) {
  return (
    <div className={`flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 ${className || ""}`} {...props} />
  )
}

export function DialogTitle({ className, ...props }) {
  return (
    <DialogPrimitive.Title className={`text-lg font-semibold leading-none tracking-tight ${className || ""}`} {...props} />
  )
}

export function DialogDescription({ className, ...props }) {
  return (
    <DialogPrimitive.Description className={`text-sm text-muted-foreground ${className || ""}`} {...props} />
  )
}
