import * as React from "react"

export function ScrollArea({ className, ...props }) {
  return (
    <div className={`relative overflow-hidden ${className || ""}`} {...props} />
  )
}

export function ScrollBar({ className, ...props }) {
  return (
    <div className="flex touch-none select-none transition-colors" {...props} />
  )
}

export function ScrollBarThumb({ className, ...props }) {
  return (
    <div className="relative flex-1 touch-none h-2.5 w-2.5 cursor-pointer" {...props} />
  )
}

export function ScrollBarCorner({ className, ...props }) {
  return (
    <div className="inline-block w-2.5 h-2.5" {...props} />
  )
}

export function ScrollBarX({ className, ...props }) {
  return (
    <ScrollBar orientation="horizontal" className={className} {...props} />
  )
}

export function ScrollBarY({ className, ...props }) {
  return (
    <ScrollBar orientation="vertical" className={className} {...props} />
  )
}

export function ScrollAreaViewport({ className, ...props }) {
  return (
    <div className="h-full w-full rounded-[inherit]" {...props} />
  )
}

export function ScrollAreaThumb({ className, ...props }) {
  return (
    <ScrollBarThumb className={className} {...props} />
  )
}
