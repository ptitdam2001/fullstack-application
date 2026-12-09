import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { DialogContent } from './DialogContent'
import { DialogTitle } from './DialogTitle'
import { DesignSystemLabelsProvider } from '../../providers/DesignSystemLabelsProvider/DesignSystemLabelsProvider'

describe('DialogContent (controlled, no Dialog/DialogTrigger wrapper)', () => {
  it('renders content when open is true', () => {
    render(
      <DialogContent open onOpenChange={vi.fn()}>
        <DialogTitle>Delete area</DialogTitle>
      </DialogContent>
    )
    expect(screen.getByRole('dialog', { name: 'Delete area' })).toBeInTheDocument()
  })

  it('does not render content when open is false', () => {
    render(
      <DialogContent open={false} onOpenChange={vi.fn()}>
        <DialogTitle>Delete area</DialogTitle>
      </DialogContent>
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('calls onOpenChange(false) when the built-in close button is pressed', () => {
    const onOpenChange = vi.fn()
    render(
      <DialogContent open onOpenChange={onOpenChange}>
        <DialogTitle>Delete area</DialogTitle>
      </DialogContent>
    )
    fireEvent.click(screen.getByRole('button', { name: /close/i }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('names the close button with the close label of DesignSystemLabelsProvider', () => {
    render(
      <DesignSystemLabelsProvider labels={{ close: 'Fermer' }}>
        <DialogContent open onOpenChange={vi.fn()}>
          <DialogTitle>Delete area</DialogTitle>
        </DialogContent>
      </DesignSystemLabelsProvider>
    )
    expect(screen.getByRole('button', { name: 'Fermer' })).toBeInTheDocument()
  })

  it('names the close button with closeLabel over the provider label', () => {
    render(
      <DesignSystemLabelsProvider labels={{ close: 'Fermer' }}>
        <DialogContent open onOpenChange={vi.fn()} closeLabel="Fermer la fenêtre">
          <DialogTitle>Delete area</DialogTitle>
        </DialogContent>
      </DesignSystemLabelsProvider>
    )
    expect(screen.getByRole('button', { name: 'Fermer la fenêtre' })).toBeInTheDocument()
  })
})
