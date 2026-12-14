import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaUtensils, FaChevronDown, FaMapMarkerAlt } from 'react-icons/fa'
import SpotlightCard from './SpotlightCard'
import { FOCUS_RING, Tabs, tabPanelProps } from './ui'
import foodData from '../data/food.json'

type FoodSpot = {
  name: string
  location: string
  score: number
  cuisines: string[]
  price: string
  note: string
}

type Category = 'Restaurants' | 'Desserts' | 'Bakeries' | 'Coffee & Tea'

const CATEGORIES: { name: Category; emoji: string }[] = [
  { name: 'Restaurants', emoji: '🍜' },
  { name: 'Desserts', emoji: '🍰' },
  { name: 'Bakeries', emoji: '🥐' },
  { name: 'Coffee & Tea', emoji: '☕' },
]

const DATA = foodData as { beliUrl: string; updated: string; categories: Partial<Record<Category, FoodSpot[]>> }

// ── Stats (computed once from the synced Beli data) ──────────────
const GENERIC_CUISINES = new Set(['Food Truck', 'Fast Food', 'Fast Casual', 'Street Food', 'Bar', 'Pub'])
const ALL_SPOTS = Object.values(DATA.categories).flatMap(list => list ?? [])
const CITY_COUNT = new Set(ALL_SPOTS.map(s => s.location).filter(Boolean)).size
const TOP_CUISINE = (() => {
  const counts = new Map<string, number>()
  for (const s of ALL_SPOTS) for (const c of s.cuisines) {
    if (!GENERIC_CUISINES.has(c)) counts.set(c, (counts.get(c) ?? 0) + 1)
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
})()

const PODIUM_SIZE = 3
const LIST_PREVIEW = 5
const MEDALS = ['🥇', '🥈', '🥉']

const tier = (score: number) =>
  score >= 8.5 ? { stroke: '#22c55e', text: 'text-green-600 dark:text-green-400' }
  : score >= 7 ? { stroke: '#f59e0b', text: 'text-amber-600 dark:text-amber-400' }
  : { stroke: '#f43f5e', text: 'text-rose-600 dark:text-rose-400' }

/** Circular gauge: ring fill = score / 10. */
const ScoreRing = ({ score, size = 44 }: { score: number; size?: number }) => {
  const r = (size - 6) / 2
  const circ = 2 * Math.PI * r
  const t = tier(score)
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }} role="img" aria-label={`Score ${score.toFixed(1)} out of 10`}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={4} className="stroke-gray-200 dark:stroke-gray-800" />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={4} strokeLinecap="round"
          stroke={t.stroke} strokeDasharray={circ} strokeDashoffset={circ * (1 - score / 10)}
        />
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center font-mono font-bold ${t.text} ${size > 50 ? 'text-base' : 'text-xs'}`} aria-hidden>
        {score.toFixed(1)}
      </span>
    </div>
  )
}

const Meta = ({ spot }: { spot: FoodSpot }) => (
  <div className="flex items-center gap-1.5 flex-wrap mt-1 text-xs text-gray-600 dark:text-gray-400">
    {spot.location && (
      <span className="inline-flex items-center gap-1">
        <FaMapMarkerAlt size={9} aria-hidden />
        {spot.location}
      </span>
    )}
    {spot.cuisines.slice(0, 2).map(c => (
      <span key={c} className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-[11px]">{c}</span>
    ))}
    {spot.price && <span className="font-mono text-gray-500 dark:text-gray-500">{spot.price}</span>}
  </div>
)

const Note = ({ spot }: { spot: FoodSpot }) => {
  const [expanded, setExpanded] = useState(false)
  if (!spot.note) return null
  return (
    <button
      onClick={() => setExpanded(v => !v)}
      aria-expanded={expanded}
      aria-label={expanded ? `Collapse note on ${spot.name}` : `Read full note on ${spot.name}`}
      className={`block text-left mt-2.5 pl-3 border-l-2 border-orange-300 dark:border-orange-500/50 text-xs italic text-gray-600 dark:text-gray-400 leading-relaxed hover:text-gray-900 dark:hover:text-gray-200 transition-colors rounded-sm ${FOCUS_RING}`}
    >
      <span className={`whitespace-pre-line ${expanded ? '' : 'line-clamp-2'}`}>{spot.note}</span>
    </button>
  )
}

const PodiumCard = ({ spot, place }: { spot: FoodSpot; place: number }) => (
  <motion.div whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} className="h-full">
    <SpotlightCard
      spotlightColor="rgba(249,115,22,0.12)"
      className={`h-full rounded-2xl border bg-white dark:bg-gray-900 shadow-sm ${
        place === 0 ? 'border-amber-300/70 dark:border-amber-500/40' : 'border-gray-200 dark:border-gray-800'
      }`}
    >
      <div className="relative z-10 p-5 flex flex-col h-full">
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className="text-3xl leading-none" role="img" aria-label={`Rank ${place + 1}`}>{MEDALS[place]}</span>
          <ScoreRing score={spot.score} size={56} />
        </div>
        <p className="font-display font-bold text-gray-900 dark:text-white leading-snug">{spot.name}</p>
        <Meta spot={spot} />
        <Note spot={spot} />
      </div>
    </SpotlightCard>
  </motion.div>
)

const FoodRow = ({ spot, rank }: { spot: FoodSpot; rank: number }) => (
  <li className="flex items-start gap-4 px-4 py-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-orange-300/70 dark:hover:border-orange-500/30 transition-colors">
    <span className="w-7 flex-shrink-0 pt-0.5 text-right font-mono text-sm font-bold text-gray-500 dark:text-gray-400">{rank}</span>
    <div className="flex-1 min-w-0">
      <p className="font-semibold text-gray-900 dark:text-white truncate">{spot.name}</p>
      <Meta spot={spot} />
      <Note spot={spot} />
    </div>
    <ScoreRing score={spot.score} />
  </li>
)

const FoodRankings = ({ embedded = false }: { embedded?: boolean }) => {
  const [active, setActive] = useState<Category>('Restaurants')
  const [showAll, setShowAll] = useState(false)

  const spots = DATA.categories[active] ?? []
  const podium = spots.slice(0, PODIUM_SIZE)
  const rest = spots.slice(PODIUM_SIZE)
  const visibleRest = showAll ? rest : rest.slice(0, LIST_PREVIEW)

  const selectCategory = (name: Category) => {
    setActive(name)
    setShowAll(false)
  }

  return (
    <div className={embedded ? '' : 'mt-24'}>
      {!embedded && (
        <h3 className="flex items-center gap-3 font-display text-4xl font-bold tracking-tighter text-gray-900 dark:text-white mb-4">
          <FaUtensils size={20} className="text-orange-500" aria-hidden />
          Food Rankings
        </h3>
      )}

      {/* Inline stats */}
      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mb-6">
        <span className="font-mono text-xs uppercase tracking-wider text-gray-500 dark:text-gray-500">straight from my beli</span>
        <span className="mx-2 opacity-40" aria-hidden>|</span>
        <strong className="font-semibold text-gray-900 dark:text-white">{ALL_SPOTS.length}</strong> places
        <span className="mx-1.5 opacity-40" aria-hidden>·</span>
        <strong className="font-semibold text-gray-900 dark:text-white">{CITY_COUNT}</strong> cities
        {TOP_CUISINE && (
          <>
            <span className="mx-1.5 opacity-40" aria-hidden>·</span>
            top cuisine <strong className="font-semibold text-gray-900 dark:text-white">{TOP_CUISINE}</strong>
          </>
        )}
      </p>

      <Tabs
        prefix="food"
        label="Food categories"
        items={CATEGORIES.map(c => ({
          id: c.name,
          label: c.name,
          icon: <span>{c.emoji}</span>,
          count: DATA.categories[c.name]?.length ?? 0,
          gradient: 'from-orange-500 to-pink-500',
        }))}
        active={active}
        onChange={selectCategory}
        className="mb-8"
      />

      <motion.div
        key={active}
        {...tabPanelProps('food', active)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="rounded-xl focus-visible:outline-none"
      >
        {spots.length === 0 ? (
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 italic">Still eating my way through this list…</p>
        ) : (
          <>
            <div className={`grid gap-4 mb-6 ${podium.length >= 3 ? 'sm:grid-cols-3' : podium.length === 2 ? 'sm:grid-cols-2' : 'max-w-sm mx-auto'}`}>
              {podium.map((spot, i) => <PodiumCard key={spot.name} spot={spot} place={i} />)}
            </div>

            {rest.length > 0 && (
              <ol className="space-y-2.5" aria-label={`${active} ranked 4 and below`}>
                {visibleRest.map((spot, i) => (
                  <FoodRow key={`${spot.name}-${i}`} spot={spot} rank={i + PODIUM_SIZE + 1} />
                ))}
              </ol>
            )}
          </>
        )}
      </motion.div>

      <div className="mt-5 flex items-center justify-between gap-4">
        {rest.length > LIST_PREVIEW ? (
          <button
            onClick={() => setShowAll(v => !v)}
            aria-expanded={showAll}
            aria-controls="food-panel"
            className={`flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors rounded ${FOCUS_RING}`}
          >
            {showAll ? 'Show less' : `Show all ${spots.length}`}
            <motion.span animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex">
              <FaChevronDown size={10} aria-hidden />
            </motion.span>
          </button>
        ) : <span />}

        {DATA.beliUrl && (
          <a
            href={DATA.beliUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm font-mono text-orange-600 dark:text-orange-400 hover:underline rounded ${FOCUS_RING}`}
          >
            Follow me on Beli →
          </a>
        )}
      </div>
    </div>
  )
}

export default FoodRankings
