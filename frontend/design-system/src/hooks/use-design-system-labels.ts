import { useContext } from 'react'
import {
  DesignSystemLabelsContext,
  type DesignSystemLabels,
} from '../providers/DesignSystemLabelsProvider/DesignSystemLabelsContext'

/** Screen-reader labels of the nearest `DesignSystemLabelsProvider`, or the English defaults without one. */
export const useDesignSystemLabels = (): DesignSystemLabels => useContext(DesignSystemLabelsContext)
