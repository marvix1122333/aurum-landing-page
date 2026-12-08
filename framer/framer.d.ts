declare module 'framer' {
  import type { ComponentType } from 'react'

  export const addPropertyControls: (
    component: ComponentType<any>,
    controls: Record<string, any>,
  ) => void

  export const ControlType: {
    Array: any
    Boolean: any
    Color: any
    ComponentInstance: any
    Date: any
    Enum: any
    EventHandler: any
    File: any
    ResponsiveImage: any
    Number: any
    Object: any
    String: any
    Transition: any
    Link: any
    Padding: any
    BorderRadius: any
    Border: any
    BoxShadow: any
    Gap: any
    Font: any
    Cursor: any
    TrackingId: any
  }
}
