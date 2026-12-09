import * as React from 'react'
import { MoreHorizontalIcon } from 'lucide-react'

import { cn } from '../../utils/cn'
import { useDesignSystemLabels } from '../../hooks/use-design-system-labels'

type PaginationEllipsisProps = React.ComponentProps<'span'> & {
  /** Screen-reader label; defaults to the `morePages` label of `DesignSystemLabelsProvider`. */
  label?: string
}

function PaginationEllipsis({ className, label, ...props }: PaginationEllipsisProps) {
  const labels = useDesignSystemLabels()

  return (
    <span
      role="presentation"
      data-slot="pagination-ellipsis"
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <MoreHorizontalIcon aria-hidden="true" className="size-4" />
      <span className="sr-only">{label ?? labels.morePages}</span>
    </span>
  )
}

export { PaginationEllipsis }
