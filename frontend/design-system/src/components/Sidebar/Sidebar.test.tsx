import { afterEach, describe, it, expect, vi } from 'vitest'
import { SidebarPage } from './Sidebar.page'

describe('Sidebar on mobile', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders no sheet until the trigger is pressed', () => {
    const page = new SidebarPage().onMobile().render()
    expect(page.sheet()).not.toBeInTheDocument()
  })

  it('opens the sheet when the trigger is pressed', () => {
    const page = new SidebarPage().onMobile().render().pressTrigger()
    expect(page.sheet()).toHaveAttribute('data-mobile', 'true')
    expect(page.link('Teams')).toBeInTheDocument()
  })

  it('renders no PressResponder warning: the sheet has no trigger inside it', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    new SidebarPage().onMobile().render()
    expect(warn).not.toHaveBeenCalledWith(expect.stringContaining('PressResponder'))
  })
})

describe('SidebarTrigger label', () => {
  it('is "Toggle Sidebar" outside a DesignSystemLabelsProvider', () => {
    const page = new SidebarPage().onMobile().render()
    expect(page.trigger()).toHaveAccessibleName('Toggle Sidebar')
  })

  it('uses the toggleSidebar label of DesignSystemLabelsProvider', () => {
    const page = new SidebarPage().onMobile().withLabels({ toggleSidebar: 'Afficher ou masquer le menu' }).render()
    expect(page.trigger()).toHaveAccessibleName('Afficher ou masquer le menu')
  })

  it('prefers toggleLabel over the provider label', () => {
    const page = new SidebarPage({ toggleLabel: 'Menu' })
      .onMobile()
      .withLabels({ toggleSidebar: 'Afficher ou masquer le menu' })
      .render()
    expect(page.trigger()).toHaveAccessibleName('Menu')
  })
})
