import * as React from 'react'
import { PanelLeftIcon } from 'lucide-react'

import { cn } from '../../utils/cn'
import { Button } from '../Button/Button'
import { useSidebar } from './SidebarContext'
import { useDesignSystemLabels } from '../../hooks/use-design-system-labels'

type SidebarTriggerProps = React.ComponentProps<typeof Button> & {
  /** Screen-reader label; defaults to the `toggleSidebar` label of `DesignSystemLabelsProvider`. */
  toggleLabel?: string
}

function SidebarTrigger({ className, onClick, toggleLabel, ...props }: SidebarTriggerProps) {
  const { toggleSidebar } = useSidebar()
  const labels = useDesignSystemLabels()

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
      className={cn('size-7', className)}
      onClick={event => {
        onClick?.(event)
        toggleSidebar()
      }}
      {...props}
    >
      <PanelLeftIcon />
      <span className="sr-only">{toggleLabel ?? labels.toggleSidebar}</span>
    </Button>
  )
}

export { SidebarTrigger }
