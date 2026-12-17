import { useEffect, useRef } from 'react'
import styles from '@/scss/components/Silk.module.scss'

interface Props {
  // base tint as hex, e.g. "#5c2a1a"
  color: string
  speed?: number
  scale?: number
  rotation?: number
  noiseIntensity?: number
  className?: string
}

// Port of the ReactBits "Silk" shader to raw WebGL — same look, no three.js.
const VERTEX = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`

const FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec3 uColor;
uniform float uSpeed;
uniform float uScale;
uniform float uRotation;
uniform float uNoiseIntensity;
uniform vec2 uAspect;

const float e = 2.71828182845904523536;

float noise(vec2 texCoord) {
  float G = e;
  vec2 r = (G * sin(G * texCoord));
  return fract(r.x * r.y * (1.0 + texCoord.x));
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  mat2 rot = mat2(c, -s, s, c);
  return rot * uv;
}

void main() {
  float rnd = noise(gl_FragCoord.xy);
  vec2 uv = rotateUvs(vUv * uAspect * uScale, uRotation);
  vec2 tex = uv * uScale;
  float tOffset = uSpeed * uTime;

  tex.y += 0.03 * sin(8.0 * tex.x - tOffset);

  float pattern = 0.6 +
                  0.4 * sin(5.0 * (tex.x + tex.y +
                                   cos(3.0 * tex.x + 5.0 * tex.y) +
                                   0.02 * tOffset) +
                           sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));

  vec4 col = vec4(uColor, 1.0) * vec4(pattern) - rnd / 15.0 * uNoiseIntensity;
  col.a = 1.0;
  gl_FragColor = col;
}`

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

export default function Silk({
  color,
  speed = 4,
  scale = 1,
  rotation = 0,
  noiseIntensity = 1.2,
  className = '',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // colour can change with the theme without rebuilding the GL program
  const colorRef = useRef(hexToRgb(color))

  useEffect(() => {
    colorRef.current = hexToRgb(color)
  }, [color])

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: false })
    if (!canvas || !gl) return

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
    const program = gl.createProgram()
    if (!vs || !fs || !program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    gl.useProgram(program)

    // one oversized triangle covers the viewport
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPosition = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(aPosition)
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0)

    const u = {
      time: gl.getUniformLocation(program, 'uTime'),
      color: gl.getUniformLocation(program, 'uColor'),
      speed: gl.getUniformLocation(program, 'uSpeed'),
      scale: gl.getUniformLocation(program, 'uScale'),
      rotation: gl.getUniformLocation(program, 'uRotation'),
      noise: gl.getUniformLocation(program, 'uNoiseIntensity'),
      aspect: gl.getUniformLocation(program, 'uAspect'),
    }
    gl.uniform1f(u.speed, speed)
    gl.uniform1f(u.scale, scale)
    gl.uniform1f(u.rotation, rotation)
    gl.uniform1f(u.noise, noiseIntensity)

    // cap DPR — it's a soft background, full retina resolution is wasted GPU
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
      // keep the silk folds from stretching on wide screens
      gl.uniform2f(u.aspect, w > h ? w / h : 1, h > w ? h / w : 1)
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let time = 0
    let last = 0
    let frame = 0
    let onScreen = true

    const draw = (now: number) => {
      const delta = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      time += 0.1 * delta * 60
      gl.uniform1f(u.time, time)
      gl.uniform3fv(u.color, colorRef.current)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!reduced && onScreen) frame = requestAnimationFrame(draw)
    }

    // stop burning GPU while the section is scrolled away
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (onScreen) {
        last = 0
        frame = requestAnimationFrame(draw)
      }
    })
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibility.disconnect()
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buffer)
    }
  }, [speed, scale, rotation, noiseIntensity])

  return <canvas ref={canvasRef} className={`${styles.canvas} ${className}`} aria-hidden="true" />
}
