import { m } from 'framer-motion'
import { Bottle, Gummy } from './Bottle'

/**
 * The bundle picture. Six bottle slots exist at all times; the chosen bundle
 * decides where each one stands. Springs keep a fast re-selection interruptible.
 */
type Slot = { x: number; y: number; s: number; o: number; z: number }

const LAYOUTS: Record<number, Slot[]> = {
  1: [
    { x: 0, y: 0, s: 1, o: 1, z: 6 },
    { x: -14, y: 4, s: 0.82, o: 0, z: 5 },
    { x: 14, y: 4, s: 0.82, o: 0, z: 5 },
    { x: -26, y: -4, s: 0.7, o: 0, z: 1 },
    { x: 0, y: -6, s: 0.7, o: 0, z: 1 },
    { x: 26, y: -4, s: 0.7, o: 0, z: 1 },
  ],
  3: [
    { x: 0, y: 3, s: 0.86, o: 1, z: 6 },
    { x: -27, y: -1, s: 0.74, o: 1, z: 5 },
    { x: 27, y: -1, s: 0.74, o: 1, z: 5 },
    { x: -26, y: -6, s: 0.62, o: 0, z: 1 },
    { x: 0, y: -8, s: 0.62, o: 0, z: 1 },
    { x: 26, y: -6, s: 0.62, o: 0, z: 1 },
  ],
  // One gentle arc of six: the middle pair forward, the ends a step back.
  6: [
    { x: -8, y: 6, s: 0.56, o: 1, z: 6 },
    { x: 8, y: 6, s: 0.56, o: 1, z: 6 },
    { x: -24, y: 3, s: 0.52, o: 1, z: 5 },
    { x: 24, y: 3, s: 0.52, o: 1, z: 5 },
    { x: -40, y: 0, s: 0.48, o: 1, z: 4 },
    { x: 40, y: 0, s: 0.48, o: 1, z: 4 },
  ],
}

const spring = { type: 'spring' as const, duration: 0.7, bounce: 0.12 }

export function BottleStage({ bottles, label, square = false }: { bottles: number; label: string; square?: boolean }) {
  const layout = LAYOUTS[bottles] ?? LAYOUTS[1]
  return (
    <div role="img" aria-label={label} className={`relative aspect-[5/4] w-full select-none ${square ? 'lg:aspect-square' : ''}`}>
      {/* moon */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[6%] aspect-square w-[64%] -translate-x-1/2 rounded-full"
        style={{
          background: 'radial-gradient(circle at 38% 34%, #f8e8c4 0%, #efd6a2 38%, #c9a96b 100%)',
          opacity: 0.9,
        }}
      />
      {/* horizon shelf */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[6%] bottom-[7%] h-[14%] rounded-[50%]"
        style={{ background: 'radial-gradient(closest-side, rgb(5 8 18 / 0.85), transparent)' }}
      />
      {layout.map((slot, i) => (
        <m.div
          key={i}
          aria-hidden="true"
          className="absolute bottom-[10%] left-1/2 -ml-[15%] w-[30%]"
          style={{ zIndex: slot.z, originY: 1 }}
          initial={false}
          animate={{ x: `${slot.x * 3.3}%`, y: `${slot.y}%`, scale: slot.s, opacity: slot.o }}
          transition={{ ...spring, delay: slot.o ? i * 0.04 : 0 }}
        >
          <Bottle className="block w-full drop-shadow-[0_24px_30px_rgb(0_0_0/0.45)]" />
        </m.div>
      ))}
      <Gummy className="absolute bottom-[5%] left-[8%] z-10 w-[9%] rotate-[-18deg]" />
      <Gummy className="absolute bottom-[3%] left-[17%] z-10 w-[7%] rotate-[24deg]" tone="#e2bd78" />
      <Gummy className="absolute bottom-[4%] right-[9%] z-10 w-[8%] rotate-[140deg]" />
    </div>
  )
}
