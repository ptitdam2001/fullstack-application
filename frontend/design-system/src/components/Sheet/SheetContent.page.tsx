import { fireEvent, screen, within } from '@testing-library/react'
import { vi } from 'vitest'
import { ComponentPage } from '../../test-utils/ComponentPage'
import { SheetContent } from './SheetContent'
import { SheetTitle } from './SheetTitle'

type Props = {
  open: boolean
  closeLabel?: string
}

export class SheetContentPage extends ComponentPage {
  onOpenChange = vi.fn()
  private props: Props

  constructor(props: Partial<Props> = {}) {
    super()
    this.props = { open: true, ...props }
  }

  render() {
    this.mount(
      <SheetContent {...this.props} onOpenChange={this.onOpenChange}>
        <SheetTitle>Edit team</SheetTitle>
      </SheetContent>
    )
    return this
  }

  title() {
    return screen.queryByText('Edit team')
  }

  /** Built-in close button: the only button of the sheet. */
  closeButton() {
    return within(screen.getByRole('dialog')).getByRole('button')
  }

  pressClose() {
    fireEvent.click(this.closeButton())
    return this
  }
}
