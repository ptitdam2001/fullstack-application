import { describe, it, expect } from 'vitest'
import { DialogContentPage } from './DialogContent.page'

describe('DialogContent (controlled, no Dialog/DialogTrigger wrapper)', () => {
  it('renders content when open is true', () => {
    const page = new DialogContentPage().render()
    expect(page.dialog()).toBeInTheDocument()
  })

  it('does not render content when open is false', () => {
    const page = new DialogContentPage({ open: false }).render()
    expect(page.dialog()).not.toBeInTheDocument()
  })

  it('calls onOpenChange(false) when the built-in close button is pressed', () => {
    const page = new DialogContentPage().render().pressClose()
    expect(page.onOpenChange).toHaveBeenCalledWith(false)
  })

  it('names the close button "Close" outside a DesignSystemLabelsProvider', () => {
    const page = new DialogContentPage().render()
    expect(page.closeButton()).toHaveAccessibleName('Close')
  })

  it('names the close button with the close label of DesignSystemLabelsProvider', () => {
    const page = new DialogContentPage().withLabels({ close: 'Fermer' }).render()
    expect(page.closeButton()).toHaveAccessibleName('Fermer')
  })

  it('names the close button with closeLabel over the provider label', () => {
    const page = new DialogContentPage({ closeLabel: 'Fermer la fenêtre' }).withLabels({ close: 'Fermer' }).render()
    expect(page.closeButton()).toHaveAccessibleName('Fermer la fenêtre')
  })
})
