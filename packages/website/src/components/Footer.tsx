import type { FC } from "react"
import { cn } from "@/lib/utils"

type FooterProps = {
  className?: string
}

export const Footer: FC<FooterProps> = ({ className }) => {
  return (
    <footer className={cn("text-muted-foreground mt-8 mb-4 flex flex-col items-center gap-2 text-sm", { className })}>
      <div>Released under the MIT License</div>
      <div>Copyright © 2023-2024 Rai</div>
    </footer>
  )
}
