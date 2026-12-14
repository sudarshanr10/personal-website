import React from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950'

/**
 * Accessible tab helpers: returns props for each tab button with roving tabIndex,
 * arrow-key / Home / End navigation, and ARIA wiring to its panel.
 */
export function useTabKeys<T extends string>(prefix: string, ids: readonly T[], active: T, setActive: (id: T) => void) {
  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const i = ids.indexOf(active)
    let next = -1
    if (e.key === 'ArrowRight') next = (i + 1) % ids.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + ids.length) % ids.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = ids.length - 1
    if (next < 0) return
    e.preventDefault()
    setActive(ids[next])
    document.getElementById(`${prefix}-tab-${slug(ids[next])}`)?.focus()
  }

  const tabProps = (id: T) => ({
    role: 'tab' as const,
    id: `${prefix}-tab-${slug(id)}`,
    'aria-selected': active === id,
    'aria-controls': `${prefix}-panel`,
    tabIndex: active === id ? 0 : -1,
    onKeyDown,
    onClick: () => setActive(id),
  })

  const panelProps = {
    role: 'tabpanel' as const,
    id: `${prefix}-panel`,
    'aria-labelledby': `${prefix}-tab-${slug(active)}`,
    tabIndex: 0,
  }

  return { tabProps, panelProps }
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.45, delay },
})

export const SectionTitle = ({ title, icon, accent }: { title: string; icon: React.ReactNode; accent: string }) => (
  <div className="mb-10 group cursor-default">
    <h3 className="flex items-center gap-3 text-4xl font-bold tracking-tighter text-gray-900 dark:text-white">
      <motion.span
        whileHover={{ rotate: 14, scale: 1.2 }}
        transition={{ type: 'spring', stiffness: 380, damping: 12 }}
        className="flex-shrink-0"
      >
        {icon}
      </motion.span>
      <motion.span whileHover={{ x: 2 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
        {title}
      </motion.span>
    </h3>
    <div className={`mt-2 h-px rounded-full bg-gradient-to-r ${accent} w-10 group-hover:w-20 transition-all duration-300`} />
  </div>
)

export const tabPanelProps = (prefix: string, active: string) => ({
  role: 'tabpanel' as const,
  id: `${prefix}-panel`,
  'aria-labelledby': `${prefix}-tab-${slug(active)}`,
  tabIndex: 0,
})

export type TabItem<T extends string> = {
  id: T
  label: string
  icon?: React.ReactNode
  count?: number
  /** Tailwind gradient classes for the active pill, e.g. 'from-blue-500 to-violet-500' */
  gradient?: string
}

/** Segmented control with a sliding pill; accessible tabs with arrow-key navigation. */
export function Tabs<T extends string>({
  prefix, label, items, active, onChange, className = '',
}: {
  prefix: string
  label: string
  items: TabItem<T>[]
  active: T
  onChange: (id: T) => void
  className?: string
}) {
  const { tabProps } = useTabKeys(prefix, items.map(i => i.id), active, onChange)
  return (
    <div className={`flex justify-center ${className}`}>
      <div
        role="tablist"
        aria-label={label}
        className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-2xl sm:rounded-full bg-gray-100/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 backdrop-blur-sm"
      >
        {items.map(item => {
          const isActive = item.id === active
          return (
            <button
              key={item.id}
              {...tabProps(item.id)}
              className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${FOCUS_RING} ${
                isActive ? 'text-white' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={`${prefix}-tab-pill`}
                  className={`absolute inset-0 rounded-full bg-gradient-to-r ${item.gradient ?? 'from-blue-500 to-violet-500'} shadow-md`}
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                {item.icon && <span aria-hidden className="flex">{item.icon}</span>}
                {item.label}
                {item.count !== undefined && (
                  <span className={`text-xs font-mono ${isActive ? 'opacity-80' : 'opacity-60'}`}>{item.count}</span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** Pulls its child toward the cursor when nearby, then springs back. */
export const Magnetic = ({ children, strength = 0.35, radius = 90 }: { children: React.ReactNode; strength?: number; radius?: number }) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 })

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    x.set(dx * strength)
    y.set(dy * strength)
  }
  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      style={{ x: sx, y: sy, padding: radius / 3, margin: -radius / 3 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}
