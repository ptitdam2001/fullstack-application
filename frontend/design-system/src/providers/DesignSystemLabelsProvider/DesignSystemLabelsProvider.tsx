import * as React from 'react'
import {
  DEFAULT_DESIGN_SYSTEM_LABELS,
  DesignSystemLabelsContext,
  type DesignSystemLabels,
} from './DesignSystemLabelsContext'

type DesignSystemLabelsProviderProps = {
  /** Translated labels; a missing key keeps its English default. */
  labels: Partial<DesignSystemLabels>
  children: React.ReactNode
}

export const DesignSystemLabelsProvider = ({ labels, children }: DesignSystemLabelsProviderProps) => {
  const { close, toggleSidebar, morePages, more } = labels
  // Memoized on the strings, not on `labels`: an inline object would re-render every consumer on each render.
  const value = React.useMemo<DesignSystemLabels>(
    () => ({
      close: close ?? DEFAULT_DESIGN_SYSTEM_LABELS.close,
      toggleSidebar: toggleSidebar ?? DEFAULT_DESIGN_SYSTEM_LABELS.toggleSidebar,
      morePages: morePages ?? DEFAULT_DESIGN_SYSTEM_LABELS.morePages,
      more: more ?? DEFAULT_DESIGN_SYSTEM_LABELS.more,
    }),
    [close, toggleSidebar, morePages, more]
  )

  return <DesignSystemLabelsContext.Provider value={value}>{children}</DesignSystemLabelsContext.Provider>
}
