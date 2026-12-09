import { afterEach, describe, it, expect, vi } from 'vitest'
import { TranslatedDesignSystemLabelsPage } from './TranslatedDesignSystemLabels.page'

// react-intl is mocked globally: formatMessage returns the message id.
describe('TranslatedDesignSystemLabels', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('names the close button of a dialog with common.close', () => {
    const page = new TranslatedDesignSystemLabelsPage().renderDialog()

    expect(page.dialogCloseButton()).toHaveAccessibleName('common.close')
  })

  it('names the sidebar trigger with common.a11y.toggleSidebar', () => {
    const page = new TranslatedDesignSystemLabelsPage().renderSidebarTrigger()

    expect(page.sidebarTrigger()).toHaveAccessibleName('common.a11y.toggleSidebar')
  })

  it('labels the pagination ellipsis with common.a11y.morePages', () => {
    const page = new TranslatedDesignSystemLabelsPage().renderPaginationEllipsis()

    expect(page.paginationEllipsis()).toHaveTextContent('common.a11y.morePages')
  })
})
