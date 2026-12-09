import * as React from 'react'
import { MoreHorizontal } from 'lucide-react'

import { cn } from '../../utils/cn'
import { useDesignSystemLabels } from '../../hooks/use-design-system-labels'

type BreadcrumbEllipsisProps = React.ComponentProps<'span'> & {
  /** Screen-reader label; defaults to the `more` label of `DesignSystemLabelsProvider`. */
  label?: string
}

function BreadcrumbEllipsis({ className, label, ...props }: BreadcrumbEllipsisProps) {
  const labels = useDesignSystemLabels()

  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <MoreHorizontal aria-hidden="true" className="size-4" />
      <span className="sr-only">{label ?? labels.more}</span>
    </span>
  )
}

export { BreadcrumbEllipsis }
