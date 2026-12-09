import type { ReactNode } from 'react'
import { useIntl } from 'react-intl'
import { DesignSystemLabelsProvider } from '@repo/design-system'

/** Gives the design system its screen-reader labels in the current locale (close button, sidebar toggle, ellipsis). */
export const TranslatedDesignSystemLabels = ({ children }: { children: ReactNode }) => {
  const intl = useIntl()

  return (
    <DesignSystemLabelsProvider
      labels={{
        close: intl.formatMessage({ id: 'common.close' }),
        toggleSidebar: intl.formatMessage({ id: 'common.a11y.toggleSidebar' }),
        morePages: intl.formatMessage({ id: 'common.a11y.morePages' }),
        more: intl.formatMessage({ id: 'common.a11y.more' }),
      }}
    >
      {children}
    </DesignSystemLabelsProvider>
  )
}
