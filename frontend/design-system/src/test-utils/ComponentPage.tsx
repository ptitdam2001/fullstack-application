import type { ReactElement } from 'react'
import { render } from '@testing-library/react'
import { DesignSystemLabelsProvider } from '../providers/DesignSystemLabelsProvider/DesignSystemLabelsProvider'
import type { DesignSystemLabels } from '../providers/DesignSystemLabelsProvider/DesignSystemLabelsContext'

/**
 * Base of the page objects of the design system tests: renders a component, optionally under
 * `DesignSystemLabelsProvider`, and reads its root element. A page adds the getters and actions of its component.
 */
export abstract class ComponentPage {
  #providerLabels?: Partial<DesignSystemLabels>
  #container: HTMLElement | null = null

  /** Renders the component under a `DesignSystemLabelsProvider` holding these labels. */
  withLabels(labels: Partial<DesignSystemLabels>) {
    this.#providerLabels = labels
    return this
  }

  protected mount(ui: ReactElement) {
    const labels = this.#providerLabels
    const { container } = render(
      labels ? <DesignSystemLabelsProvider labels={labels}>{ui}</DesignSystemLabelsProvider> : ui
    )
    this.#container = container
  }

  /** First element rendered by the component (overlays render in a portal: use their own getters). */
  root() {
    return this.#container?.firstElementChild ?? null
  }

  icon() {
    return this.#container?.querySelector('svg') ?? null
  }
}
