import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FoodRankings from './FoodRankings'
import { Tabs, tabPanelProps } from './ui'

/**
 * Sections shown inside the About → Life tab.
 * To add something new (e.g. Anime, Travel, Bodybuilding), append an entry:
 *   { id: 'travel', label: 'Travel', emoji: '✈️', content: <YourComponent /> }
 * The sub-menu appears automatically once there is more than one entry.
 */
const LIFE_SECTIONS: { id: string; label: string; emoji: string; content: React.ReactNode }[] = [
  { id: 'food', label: 'Food', emoji: '🍜', content: <FoodRankings embedded /> },
]

const Life = () => {
  const [active, setActive] = useState(LIFE_SECTIONS[0].id)
  const current = LIFE_SECTIONS.find(s => s.id === active) ?? LIFE_SECTIONS[0]
  const hasMenu = LIFE_SECTIONS.length > 1

  return (
    <div>
      {hasMenu && (
        <Tabs
          prefix="life"
          label="Life sections"
          items={LIFE_SECTIONS.map(x => ({ id: x.id, label: x.label, icon: <span>{x.emoji}</span>, gradient: 'from-orange-500 to-pink-500' }))}
          active={active}
          onChange={setActive}
          className="mb-8"
        />
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          {...(hasMenu ? tabPanelProps('life', active) : {})}
          className="rounded-xl focus-visible:outline-none"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {current.content}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default Life
