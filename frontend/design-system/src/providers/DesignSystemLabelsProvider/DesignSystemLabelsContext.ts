import * as React from 'react'

/** Texts the design system renders for screen readers only, without a visible label to translate. */
export type DesignSystemLabels = {
  /** Close button of `DialogContent` and `SheetContent`. */
  close: string
  /** `SidebarTrigger`. */
  toggleSidebar: string
  /** `PaginationEllipsis`. */
  morePages: string
  /** `BreadcrumbEllipsis`. */
  more: string
}

/** English fallback, used outside a `DesignSystemLabelsProvider` (stories, standalone use). */
export const DEFAULT_DESIGN_SYSTEM_LABELS: DesignSystemLabels = {
  close: 'Close',
  toggleSidebar: 'Toggle Sidebar',
  morePages: 'More pages',
  more: 'More',
}

export const DesignSystemLabelsContext = React.createContext<DesignSystemLabels>(DEFAULT_DESIGN_SYSTEM_LABELS)
