/**
 * Local stand-in for the `framer` runtime used only by the preview harness.
 * Inside Framer the real module replaces it.
 */
export const ControlType = {
  Array: 'array',
  Boolean: 'boolean',
  Border: 'border',
  BorderRadius: 'borderRadius',
  BoxShadow: 'boxShadow',
  Color: 'color',
  ComponentInstance: 'componentInstance',
  Cursor: 'cursor',
  Date: 'date',
  Enum: 'enum',
  EventHandler: 'eventHandler',
  File: 'file',
  Font: 'font',
  Gap: 'gap',
  Link: 'link',
  Number: 'number',
  Object: 'object',
  Padding: 'padding',
  ResponsiveImage: 'responsiveImage',
  String: 'string',
  TrackingId: 'trackingId',
  Transition: 'transition',
}

export function addPropertyControls() {
  /* No-op outside Framer. */
}
