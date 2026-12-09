import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DesignSystemLabelsProvider } from './DesignSystemLabelsProvider'
import { DEFAULT_DESIGN_SYSTEM_LABELS } from './DesignSystemLabelsContext'
import { useDesignSystemLabels } from '../../hooks/use-design-system-labels'

const LabelsConsumer = () => {
  const labels = useDesignSystemLabels()
  return <output>{JSON.stringify(labels)}</output>
}

const renderedLabels = () => JSON.parse(screen.getByRole('status').textContent ?? '{}')

describe('useDesignSystemLabels', () => {
  it('returns the English defaults outside a DesignSystemLabelsProvider', () => {
    render(<LabelsConsumer />)

    expect(renderedLabels()).toEqual(DEFAULT_DESIGN_SYSTEM_LABELS)
  })
})

describe('DesignSystemLabelsProvider', () => {
  it('provides the given labels', () => {
    const labels = { close: 'Fermer', toggleSidebar: 'Afficher le menu', morePages: 'Autres pages', more: 'Plus' }

    render(
      <DesignSystemLabelsProvider labels={labels}>
        <LabelsConsumer />
      </DesignSystemLabelsProvider>
    )

    expect(renderedLabels()).toEqual(labels)
  })

  it('keeps the English default of a label it does not receive', () => {
    render(
      <DesignSystemLabelsProvider labels={{ close: 'Fermer' }}>
        <LabelsConsumer />
      </DesignSystemLabelsProvider>
    )

    expect(renderedLabels()).toEqual({ ...DEFAULT_DESIGN_SYSTEM_LABELS, close: 'Fermer' })
  })
})
