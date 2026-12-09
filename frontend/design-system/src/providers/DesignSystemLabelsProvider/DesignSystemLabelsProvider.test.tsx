import { describe, it, expect } from 'vitest'
import { DEFAULT_DESIGN_SYSTEM_LABELS } from './DesignSystemLabelsContext'
import { DesignSystemLabelsProviderPage } from './DesignSystemLabelsProvider.page'

describe('useDesignSystemLabels', () => {
  it('returns the English defaults outside a DesignSystemLabelsProvider', () => {
    const page = new DesignSystemLabelsProviderPage().render()

    expect(page.labels()).toEqual(DEFAULT_DESIGN_SYSTEM_LABELS)
  })
})

describe('DesignSystemLabelsProvider', () => {
  it('provides the given labels', () => {
    const labels = { close: 'Fermer', toggleSidebar: 'Afficher le menu', morePages: 'Autres pages', more: 'Plus' }

    const page = new DesignSystemLabelsProviderPage().withLabels(labels).render()

    expect(page.labels()).toEqual(labels)
  })

  it('keeps the English default of a label it does not receive', () => {
    const page = new DesignSystemLabelsProviderPage().withLabels({ close: 'Fermer' }).render()

    expect(page.labels()).toEqual({ ...DEFAULT_DESIGN_SYSTEM_LABELS, close: 'Fermer' })
  })
})
