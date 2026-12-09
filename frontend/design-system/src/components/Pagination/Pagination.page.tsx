import type { ReactElement } from 'react'
import { screen } from '@testing-library/react'
import { ComponentPage } from '../../test-utils/ComponentPage'

/** Page of the Pagination primitives: each test renders the part it checks. */
export class PaginationPage extends ComponentPage {
  render(ui: ReactElement) {
    this.mount(ui)
    return this
  }

  text(content: string) {
    return screen.getByText(content)
  }

  currentPageLink() {
    return screen.getByRole('link', { current: 'page' })
  }
}
