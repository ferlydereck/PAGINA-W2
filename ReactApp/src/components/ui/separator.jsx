import * as React from "react"

export function Separator({ className, orientation = "horizontal", ...props }) {
  const orientationClass = orientation === "horizontal" ? "h-px" : "w-px";
  return (
    <div className={`shrink-0 bg-border ${orientationClass} ${className || ""}`} {...props} />
  )
}
