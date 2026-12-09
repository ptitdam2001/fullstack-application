import { describe, it, expect } from 'vitest'
import { Breadcrumb } from './Breadcrumb'
import { BreadcrumbList } from './BreadcrumbList'
import { BreadcrumbItem } from './BreadcrumbItem'
import { BreadcrumbLink } from './BreadcrumbLink'
import { BreadcrumbPage as BreadcrumbPageItem } from './BreadcrumbPage'
import { BreadcrumbSeparator } from './BreadcrumbSeparator'
import { BreadcrumbEllipsis } from './BreadcrumbEllipsis'
import { BreadcrumbPage } from './Breadcrumb.page'

// `BreadcrumbPage` is both the current-page component and the page object of this file: the component is
// imported as `BreadcrumbPageItem`.

// ─── Breadcrumb ───────────────────────────────────────────────────────────────

describe('Breadcrumb', () => {
  it('sets data-slot="breadcrumb"', () => {
    const page = new BreadcrumbPage().render(<Breadcrumb />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb')
  })

  it('renders a <nav> element', () => {
    const page = new BreadcrumbPage().render(<Breadcrumb />)
    expect(page.root()?.nodeName).toBe('NAV')
  })

  it('has aria-label="breadcrumb"', () => {
    const page = new BreadcrumbPage().render(<Breadcrumb />)
    expect(page.root()).toHaveAttribute('aria-label', 'breadcrumb')
  })

  it('renders children', () => {
    const page = new BreadcrumbPage().render(
      <Breadcrumb>
        <span>child</span>
      </Breadcrumb>
    )
    expect(page.text('child')).toBeInTheDocument()
  })
})

// ─── BreadcrumbList ───────────────────────────────────────────────────────────

describe('BreadcrumbList', () => {
  it('sets data-slot="breadcrumb-list"', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbList />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-list')
  })

  it('renders an <ol> element', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbList />)
    expect(page.root()?.nodeName).toBe('OL')
  })

  it('forwards className', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbList className="custom" />)
    expect(page.root()).toHaveClass('custom')
  })
})

// ─── BreadcrumbItem ───────────────────────────────────────────────────────────

describe('BreadcrumbItem', () => {
  it('sets data-slot="breadcrumb-item"', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbItem />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-item')
  })

  it('renders a <li> element', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbItem />)
    expect(page.root()?.nodeName).toBe('LI')
  })
})

// ─── BreadcrumbLink ───────────────────────────────────────────────────────────

describe('BreadcrumbLink', () => {
  it('sets data-slot="breadcrumb-link"', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbLink href="/home" />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-link')
  })

  it('renders an <a> element by default', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbLink href="/home">Home</BreadcrumbLink>)
    expect(page.root()?.nodeName).toBe('A')
  })

  it('renders children', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbLink href="/home">Home</BreadcrumbLink>)
    expect(page.text('Home')).toBeInTheDocument()
  })
})

// ─── BreadcrumbPage ───────────────────────────────────────────────────────────

describe('BreadcrumbPage', () => {
  it('sets data-slot="breadcrumb-page"', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbPageItem />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-page')
  })

  it('has aria-current="page"', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbPageItem />)
    expect(page.root()).toHaveAttribute('aria-current', 'page')
  })

  it('renders children', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbPageItem>Settings</BreadcrumbPageItem>)
    expect(page.text('Settings')).toBeInTheDocument()
  })
})

// ─── BreadcrumbSeparator ──────────────────────────────────────────────────────

describe('BreadcrumbSeparator', () => {
  it('sets data-slot="breadcrumb-separator"', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbSeparator />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-separator')
  })

  it('has role="presentation"', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbSeparator />)
    expect(page.root()).toHaveAttribute('role', 'presentation')
  })

  it('renders custom children', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbSeparator>/</BreadcrumbSeparator>)
    expect(page.text('/')).toBeInTheDocument()
  })
})

// ─── BreadcrumbEllipsis ───────────────────────────────────────────────────────

describe('BreadcrumbEllipsis', () => {
  it('sets data-slot="breadcrumb-ellipsis"', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbEllipsis />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-ellipsis')
  })

  it('has role="presentation"', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbEllipsis />)
    expect(page.root()).toHaveAttribute('role', 'presentation')
  })

  it('forwards className', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbEllipsis className="custom" />)
    expect(page.root()).toHaveClass('custom')
  })

  it('exposes its label to screen readers: no aria-hidden on it or its ancestors', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbEllipsis />)
    expect(page.text('More').closest('[aria-hidden="true"]')).toBeNull()
  })

  it('hides its icon from screen readers', () => {
    const page = new BreadcrumbPage().render(<BreadcrumbEllipsis />)
    expect(page.icon()).toHaveAttribute('aria-hidden', 'true')
  })

  it('uses the more label of DesignSystemLabelsProvider', () => {
    const page = new BreadcrumbPage().withLabels({ more: 'Plus' }).render(<BreadcrumbEllipsis />)
    expect(page.root()).toHaveTextContent('Plus')
  })

  it('prefers the label prop over the provider label', () => {
    const page = new BreadcrumbPage().withLabels({ more: 'Plus' }).render(<BreadcrumbEllipsis label="Pages masquées" />)
    expect(page.root()).toHaveTextContent('Pages masquées')
  })
})

// ─── Composed ─────────────────────────────────────────────────────────────────

describe('Breadcrumb (composed)', () => {
  it('renders full breadcrumb structure', () => {
    const page = new BreadcrumbPage().render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPageItem>Settings</BreadcrumbPageItem>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
    expect(page.text('Home')).toBeInTheDocument()
    expect(page.text('Settings')).toBeInTheDocument()
  })
})
