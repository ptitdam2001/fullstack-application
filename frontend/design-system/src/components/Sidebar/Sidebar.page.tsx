import { fireEvent, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { ComponentPage } from '../../test-utils/ComponentPage'
import { Sidebar } from './Sidebar'
import { SidebarProvider } from './SidebarProvider'
import { SidebarTrigger } from './SidebarTrigger'

type Props = {
  toggleLabel?: string
}

export class SidebarPage extends ComponentPage {
  private props: Props

  constructor(props: Props = {}) {
    super()
    this.props = props
  }

  /** Matches the mobile breakpoint: the sidebar renders as a sheet. Restore the mocks in afterEach. */
  onMobile() {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      query =>
        ({
          matches: true,
          media: query,
          addEventListener: () => {},
          removeEventListener: () => {},
        }) as unknown as MediaQueryList
    )
    return this
  }

  render() {
    this.mount(
      <SidebarProvider>
        <Sidebar>
          <a href="/teams">Teams</a>
        </Sidebar>
        <SidebarTrigger {...this.props} />
      </SidebarProvider>
    )
    return this
  }

  /** The trigger is the only button while the mobile sheet is closed. */
  trigger() {
    return screen.getByRole('button')
  }

  pressTrigger() {
    fireEvent.click(this.trigger())
    return this
  }

  sheet() {
    return screen.queryByRole('dialog')
  }

  link(name: string) {
    return screen.queryByRole('link', { name })
  }
}
