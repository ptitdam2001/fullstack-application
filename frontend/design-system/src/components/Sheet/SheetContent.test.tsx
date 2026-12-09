import { describe, it, expect } from 'vitest'
import { SheetContentPage } from './SheetContent.page'

describe('SheetContent (controlled, no Sheet/DialogTrigger wrapper)', () => {
  it('renders content when open is true', () => {
    const page = new SheetContentPage().render()
    expect(page.title()).toBeInTheDocument()
  })

  it('does not render content when open is false', () => {
    const page = new SheetContentPage({ open: false }).render()
    expect(page.title()).not.toBeInTheDocument()
  })

  it('calls onOpenChange(false) when the built-in close button is pressed', () => {
    const page = new SheetContentPage().render().pressClose()
    expect(page.onOpenChange).toHaveBeenCalledWith(false)
  })

  it('names the close button "Close" outside a DesignSystemLabelsProvider', () => {
    const page = new SheetContentPage().render()
    expect(page.closeButton()).toHaveAccessibleName('Close')
  })

  it('names the close button with the close label of DesignSystemLabelsProvider', () => {
    const page = new SheetContentPage().withLabels({ close: 'Fermer' }).render()
    expect(page.closeButton()).toHaveAccessibleName('Fermer')
  })

  it('names the close button with closeLabel over the provider label', () => {
    const page = new SheetContentPage({ closeLabel: 'Fermer la fenêtre' }).withLabels({ close: 'Fermer' }).render()
    expect(page.closeButton()).toHaveAccessibleName('Fermer la fenêtre')
  })
})
