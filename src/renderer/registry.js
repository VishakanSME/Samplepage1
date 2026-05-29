// type string -> prop-driven component. The single extensibility seam:
// adding Logic Pillar / Flow Chart later = add a folder + one entry here.
import VennDiagram from './components/VennDiagram.jsx'

export const COMPONENTS = {
  venn: { Component: VennDiagram, label: 'Venn Diagram' },
}

export const COMPONENT_TYPES = Object.keys(COMPONENTS)

export function getComponent(type) {
  return COMPONENTS[type]?.Component || null
}
