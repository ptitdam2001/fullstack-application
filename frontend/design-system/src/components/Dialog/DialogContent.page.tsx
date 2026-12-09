import { fireEvent, screen, within } from '@testing-library/react'
import { vi } from 'vitest'
import { ComponentPage } from '../../test-utils/ComponentPage'
import { DialogContent } from './DialogContent'
import { DialogTitle } from './DialogTitle'

type Props = {
  open: boolean
  closeLabel?: string
}

export class DialogContentPage extends ComponentPage {
  onOpenChange = vi.fn()
  private props: Props

  constructor(props: Partial<Props> = {}) {
    super()
    this.props = { open: true, ...props }
  }

  render() {
    this.mount(
      <DialogContent {...this.props} onOpenChange={this.onOpenChange}>
        <DialogTitle>Delete area</DialogTitle>
      </DialogContent>
    )
    return this
  }

  dialog() {
    return screen.queryByRole('dialog', { name: 'Delete area' })
  }

  /** Built-in close button: the only button of the dialog. */
  closeButton() {
    return within(screen.getByRole('dialog')).getByRole('button')
  }

  pressClose() {
    fireEvent.click(this.closeButton())
    return this
  }
}
