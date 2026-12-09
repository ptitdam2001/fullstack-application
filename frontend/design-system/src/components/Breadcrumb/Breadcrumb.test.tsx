import { describe, it, expect } from 'vitest'
import { Breadcrumb } from './Breadcrumb'
import { BreadcrumbList } from './BreadcrumbList'
import { BreadcrumbItem } from './BreadcrumbItem'
import { BreadcrumbLink } from './BreadcrumbLink'
import { BreadcrumbPage } from './BreadcrumbPage'
import { BreadcrumbSeparator } from './BreadcrumbSeparator'
import { BreadcrumbEllipsis } from './BreadcrumbEllipsis'
import { BreadcrumbTestPage } from './Breadcrumb.page'

// ─── Breadcrumb ───────────────────────────────────────────────────────────────

describe('Breadcrumb', () => {
  it('sets data-slot="breadcrumb"', () => {
    const page = new BreadcrumbTestPage().render(<Breadcrumb />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb')
  })

  it('renders a <nav> element', () => {
    const page = new BreadcrumbTestPage().render(<Breadcrumb />)
    expect(page.root()?.nodeName).toBe('NAV')
  })

  it('has aria-label="breadcrumb"', () => {
    const page = new BreadcrumbTestPage().render(<Breadcrumb />)
    expect(page.root()).toHaveAttribute('aria-label', 'breadcrumb')
  })

  it('renders children', () => {
    const page = new BreadcrumbTestPage().render(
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
    const page = new BreadcrumbTestPage().render(<BreadcrumbList />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-list')
  })

  it('renders an <ol> element', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbList />)
    expect(page.root()?.nodeName).toBe('OL')
  })

  it('forwards className', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbList className="custom" />)
    expect(page.root()).toHaveClass('custom')
  })
})

// ─── BreadcrumbItem ───────────────────────────────────────────────────────────

describe('BreadcrumbItem', () => {
  it('sets data-slot="breadcrumb-item"', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbItem />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-item')
  })

  it('renders a <li> element', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbItem />)
    expect(page.root()?.nodeName).toBe('LI')
  })
})

// ─── BreadcrumbLink ───────────────────────────────────────────────────────────

describe('BreadcrumbLink', () => {
  it('sets data-slot="breadcrumb-link"', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbLink href="/home" />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-link')
  })

  it('renders an <a> element by default', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbLink href="/home">Home</BreadcrumbLink>)
    expect(page.root()?.nodeName).toBe('A')
  })

  it('renders children', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbLink href="/home">Home</BreadcrumbLink>)
    expect(page.text('Home')).toBeInTheDocument()
  })
})

// ─── BreadcrumbPage ───────────────────────────────────────────────────────────

describe('BreadcrumbPage', () => {
  it('sets data-slot="breadcrumb-page"', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbPage />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-page')
  })

  it('has aria-current="page"', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbPage />)
    expect(page.root()).toHaveAttribute('aria-current', 'page')
  })

  it('renders children', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbPage>Settings</BreadcrumbPage>)
    expect(page.text('Settings')).toBeInTheDocument()
  })
})

// ─── BreadcrumbSeparator ──────────────────────────────────────────────────────

describe('BreadcrumbSeparator', () => {
  it('sets data-slot="breadcrumb-separator"', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbSeparator />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-separator')
  })

  it('has role="presentation"', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbSeparator />)
    expect(page.root()).toHaveAttribute('role', 'presentation')
  })

  it('renders custom children', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbSeparator>/</BreadcrumbSeparator>)
    expect(page.text('/')).toBeInTheDocument()
  })
})

// ─── BreadcrumbEllipsis ───────────────────────────────────────────────────────

describe('BreadcrumbEllipsis', () => {
  it('sets data-slot="breadcrumb-ellipsis"', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbEllipsis />)
    expect(page.root()).toHaveAttribute('data-slot', 'breadcrumb-ellipsis')
  })

  it('has role="presentation"', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbEllipsis />)
    expect(page.root()).toHaveAttribute('role', 'presentation')
  })

  it('forwards className', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbEllipsis className="custom" />)
    expect(page.root()).toHaveClass('custom')
  })

  it('exposes its label to screen readers: no aria-hidden on it or its ancestors', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbEllipsis />)
    expect(page.text('More').closest('[aria-hidden="true"]')).toBeNull()
  })

  it('hides its icon from screen readers', () => {
    const page = new BreadcrumbTestPage().render(<BreadcrumbEllipsis />)
    expect(page.icon()).toHaveAttribute('aria-hidden', 'true')
  })

  it('uses the more label of DesignSystemLabelsProvider', () => {
    const page = new BreadcrumbTestPage().withLabels({ more: 'Plus' }).render(<BreadcrumbEllipsis />)
    expect(page.root()).toHaveTextContent('Plus')
  })

  it('prefers the label prop over the provider label', () => {
    const page = new BreadcrumbTestPage()
      .withLabels({ more: 'Plus' })
      .render(<BreadcrumbEllipsis label="Pages masquées" />)
    expect(page.root()).toHaveTextContent('Pages masquées')
  })
})

// ─── Composed ─────────────────────────────────────────────────────────────────

describe('Breadcrumb (composed)', () => {
  it('renders full breadcrumb structure', () => {
    const page = new BreadcrumbTestPage().render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
    expect(page.text('Home')).toBeInTheDocument()
    expect(page.text('Settings')).toBeInTheDocument()
  })
})
