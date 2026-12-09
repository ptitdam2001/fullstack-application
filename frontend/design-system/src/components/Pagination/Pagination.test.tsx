import { describe, it, expect } from 'vitest'
import { Pagination } from './Pagination'
import { PaginationContent } from './PaginationContent'
import { PaginationItem } from './PaginationItem'
import { PaginationLink } from './PaginationLink'
import { PaginationPrevious } from './PaginationPrevious'
import { PaginationNext } from './PaginationNext'
import { PaginationEllipsis } from './PaginationEllipsis'
import { PaginationPage } from './Pagination.page'

// ─── Pagination ───────────────────────────────────────────────────────────────

describe('Pagination', () => {
  it('sets data-slot="pagination"', () => {
    const page = new PaginationPage().render(<Pagination />)
    expect(page.root()).toHaveAttribute('data-slot', 'pagination')
  })

  it('renders a <nav> element', () => {
    const page = new PaginationPage().render(<Pagination />)
    expect(page.root()?.nodeName).toBe('NAV')
  })

  it('has role="navigation"', () => {
    const page = new PaginationPage().render(<Pagination />)
    expect(page.root()).toHaveAttribute('role', 'navigation')
  })

  it('has aria-label="pagination"', () => {
    const page = new PaginationPage().render(<Pagination />)
    expect(page.root()).toHaveAttribute('aria-label', 'pagination')
  })

  it('forwards className', () => {
    const page = new PaginationPage().render(<Pagination className="custom" />)
    expect(page.root()).toHaveClass('custom')
  })
})

// ─── PaginationContent ────────────────────────────────────────────────────────

describe('PaginationContent', () => {
  it('sets data-slot="pagination-content"', () => {
    const page = new PaginationPage().render(<PaginationContent />)
    expect(page.root()).toHaveAttribute('data-slot', 'pagination-content')
  })

  it('renders a <ul> element', () => {
    const page = new PaginationPage().render(<PaginationContent />)
    expect(page.root()?.nodeName).toBe('UL')
  })
})

// ─── PaginationItem ───────────────────────────────────────────────────────────

describe('PaginationItem', () => {
  it('renders a <li> element', () => {
    const page = new PaginationPage().render(<PaginationItem />)
    expect(page.root()?.nodeName).toBe('LI')
  })
})

// ─── PaginationLink ───────────────────────────────────────────────────────────

describe('PaginationLink', () => {
  it('sets data-slot="pagination-link"', () => {
    const page = new PaginationPage().render(<PaginationLink href="#" />)
    expect(page.root()).toHaveAttribute('data-slot', 'pagination-link')
  })

  it('renders an <a> element', () => {
    const page = new PaginationPage().render(<PaginationLink href="#" />)
    expect(page.root()?.nodeName).toBe('A')
  })

  it('sets aria-current="page" when active', () => {
    const page = new PaginationPage().render(<PaginationLink href="#" isActive />)
    expect(page.root()).toHaveAttribute('aria-current', 'page')
  })

  it('does not set aria-current when inactive', () => {
    const page = new PaginationPage().render(<PaginationLink href="#" />)
    expect(page.root()).not.toHaveAttribute('aria-current')
  })

  it('sets data-active when isActive', () => {
    const page = new PaginationPage().render(<PaginationLink href="#" isActive />)
    expect(page.root()).toHaveAttribute('data-active', 'true')
  })

  it('forwards className', () => {
    const page = new PaginationPage().render(<PaginationLink href="#" className="custom" />)
    expect(page.root()).toHaveClass('custom')
  })
})

// ─── PaginationPrevious ───────────────────────────────────────────────────────

describe('PaginationPrevious', () => {
  it('sets data-slot="pagination-previous"', () => {
    const page = new PaginationPage().render(<PaginationPrevious href="#" />)
    expect(page.root()).toHaveAttribute('data-slot', 'pagination-previous')
  })

  it('has aria-label', () => {
    const page = new PaginationPage().render(<PaginationPrevious href="#" />)
    expect(page.root()).toHaveAttribute('aria-label', 'Go to previous page')
  })
})

// ─── PaginationNext ───────────────────────────────────────────────────────────

describe('PaginationNext', () => {
  it('sets data-slot="pagination-next"', () => {
    const page = new PaginationPage().render(<PaginationNext href="#" />)
    expect(page.root()).toHaveAttribute('data-slot', 'pagination-next')
  })

  it('has aria-label', () => {
    const page = new PaginationPage().render(<PaginationNext href="#" />)
    expect(page.root()).toHaveAttribute('aria-label', 'Go to next page')
  })
})

// ─── PaginationEllipsis ───────────────────────────────────────────────────────

describe('PaginationEllipsis', () => {
  it('sets data-slot="pagination-ellipsis"', () => {
    const page = new PaginationPage().render(<PaginationEllipsis />)
    expect(page.root()).toHaveAttribute('data-slot', 'pagination-ellipsis')
  })

  it('has role="presentation"', () => {
    const page = new PaginationPage().render(<PaginationEllipsis />)
    expect(page.root()).toHaveAttribute('role', 'presentation')
  })

  it('exposes its label to screen readers: no aria-hidden on it or its ancestors', () => {
    const page = new PaginationPage().render(<PaginationEllipsis />)
    expect(page.text('More pages').closest('[aria-hidden="true"]')).toBeNull()
  })

  it('hides its icon from screen readers', () => {
    const page = new PaginationPage().render(<PaginationEllipsis />)
    expect(page.icon()).toHaveAttribute('aria-hidden', 'true')
  })

  it('uses the morePages label of DesignSystemLabelsProvider', () => {
    const page = new PaginationPage().withLabels({ morePages: 'Autres pages' }).render(<PaginationEllipsis />)
    expect(page.root()).toHaveTextContent('Autres pages')
  })

  it('prefers the label prop over the provider label', () => {
    const page = new PaginationPage()
      .withLabels({ morePages: 'Autres pages' })
      .render(<PaginationEllipsis label="Pages masquées" />)
    expect(page.root()).toHaveTextContent('Pages masquées')
  })
})

// ─── Composed ─────────────────────────────────────────────────────────────────

describe('Pagination (composed)', () => {
  it('renders full pagination structure', () => {
    const page = new PaginationPage().render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
    expect(page.root()).toHaveAttribute('data-slot', 'pagination')
    expect(page.currentPageLink()).toHaveTextContent('1')
  })
})
