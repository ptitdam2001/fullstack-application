import { afterEach, describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DialogContent, DialogTitle, PaginationEllipsis, SidebarProvider, SidebarTrigger } from '@repo/design-system'
import { TranslatedDesignSystemLabels } from './TranslatedDesignSystemLabels'

// react-intl is mocked globally: formatMessage returns the message id.
describe('TranslatedDesignSystemLabels', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('names the close button of a dialog with common.close', () => {
    render(
      <TranslatedDesignSystemLabels>
        <DialogContent open onOpenChange={vi.fn()}>
          <DialogTitle>Delete area</DialogTitle>
        </DialogContent>
      </TranslatedDesignSystemLabels>
    )

    expect(screen.getByRole('button', { name: 'common.close' })).toBeInTheDocument()
  })

  it('names the sidebar trigger with common.a11y.toggleSidebar', () => {
    // SidebarProvider reads matchMedia (mobile breakpoint), which jsdom does not implement
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
    )
    render(
      <TranslatedDesignSystemLabels>
        <SidebarProvider>
          <SidebarTrigger />
        </SidebarProvider>
      </TranslatedDesignSystemLabels>
    )

    expect(screen.getByRole('button', { name: 'common.a11y.toggleSidebar' })).toBeInTheDocument()
  })

  it('labels the pagination ellipsis with common.a11y.morePages', () => {
    render(
      <TranslatedDesignSystemLabels>
        <PaginationEllipsis />
      </TranslatedDesignSystemLabels>
    )

    expect(screen.getByText('common.a11y.morePages')).toBeInTheDocument()
  })
})
