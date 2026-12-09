import { screen } from '@testing-library/react'
import { ComponentPage } from '../../test-utils/ComponentPage'
import { useDesignSystemLabels } from '../../hooks/use-design-system-labels'

const LabelsConsumer = () => <output>{JSON.stringify(useDesignSystemLabels())}</output>

export class DesignSystemLabelsProviderPage extends ComponentPage {
  render() {
    this.mount(<LabelsConsumer />)
    return this
  }

  /** Labels that `useDesignSystemLabels` returns to a component. */
  labels() {
    return JSON.parse(screen.getByRole('status').textContent ?? '{}')
  }
}
