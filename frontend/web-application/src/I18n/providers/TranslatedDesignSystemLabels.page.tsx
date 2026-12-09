import { render, screen, within } from '@testing-library/react'
import { vi } from 'vitest'
import { DialogContent, DialogTitle, PaginationEllipsis, SidebarProvider, SidebarTrigger } from '@repo/design-system'
import { TranslatedDesignSystemLabels } from './TranslatedDesignSystemLabels'

/** Renders design system components under TranslatedDesignSystemLabels and reads the labels they expose. */
export class TranslatedDesignSystemLabelsPage {
  onOpenChange = vi.fn()

  renderDialog() {
    render(
      <TranslatedDesignSystemLabels>
        <DialogContent open onOpenChange={this.onOpenChange}>
          <DialogTitle>Delete area</DialogTitle>
        </DialogContent>
      </TranslatedDesignSystemLabels>
    )
    return this
  }

  renderSidebarTrigger() {
    // SidebarProvider reads matchMedia (mobile breakpoint), which jsdom does not implement: unstub in afterEach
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
    return this
  }

  renderPaginationEllipsis() {
    render(
      <TranslatedDesignSystemLabels>
        <PaginationEllipsis data-testid="pagination-ellipsis" />
      </TranslatedDesignSystemLabels>
    )
    return this
  }

  dialogCloseButton() {
    return within(screen.getByRole('dialog')).getByRole('button')
  }

  sidebarTrigger() {
    return screen.getByRole('button')
  }

  paginationEllipsis() {
    return screen.getByTestId('pagination-ellipsis')
  }
}
