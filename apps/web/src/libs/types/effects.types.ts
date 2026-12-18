// Shapes shared by the ReactBits-style motion components.

// One run of text inside BlurText; className lets a run carry its own look
// (e.g. the gradient surname) while still animating word by word.
export interface BlurSegment {
  text: string
  className?: string
}

// One glowing ember in the EmberSparks canvas.
export interface Spark {
  x: number
  y: number
  r: number
  vy: number
  // horizontal sway
  phase: number
  sway: number
  flicker: number
  color: string
}
