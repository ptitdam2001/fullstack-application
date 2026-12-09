import type { ReactElement } from 'react'
import { screen } from '@testing-library/react'
import { ComponentPage } from '../../test-utils/ComponentPage'

/** Page of the Breadcrumb primitives: each test renders the part it checks. */
export class BreadcrumbTestPage extends ComponentPage {
  render(ui: ReactElement) {
    this.mount(ui)
    return this
  }

  text(content: string) {
    return screen.getByText(content)
  }
}
