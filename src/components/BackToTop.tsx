import { useEffect, useState } from 'react'
import { motion, AnimatePresence, animate } from 'framer-motion'
import { FaArrowUp } from 'react-icons/fa'
import { FOCUS_RING } from './ui'

/** Floating bottom-right button that returns to the home (hero) section. */
const BackToTop = () => {
  const [visible, setVisible] = useState(false)
  const [launching, setLaunching] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goHome = () => {
    if (launching) return
    setLaunching(true)
    const start = window.scrollY
    // Longer trips take a bit longer, but always clearly visible (0.8s–1.6s)
    const duration = Math.min(1.6, Math.max(0.8, start / 2500))
    const html = document.documentElement
    const prev = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto' // CSS smooth-scroll would fight the per-frame updates
    animate(start, 0, {
      duration,
      ease: [0.65, 0, 0.35, 1], // ease-in-out
      onUpdate: v => window.scrollTo(0, v),
      onComplete: () => {
        html.style.scrollBehavior = prev
        setLaunching(false)
        // Move keyboard focus to the top so the next Tab starts from the beginning
        document.getElementById('content')?.focus({ preventScroll: true })
      },
    })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          onClick={goHome}
          aria-label="Back to home"
          title="Back to home"
          initial={{ opacity: 0, y: 16, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.8 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className={`group fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full overflow-hidden flex items-center justify-center text-white bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40 ${FOCUS_RING}`}
        >
          <motion.span
            className="flex"
            aria-hidden
            animate={launching ? { y: [0, -28, 28, 0], opacity: [1, 0, 0, 1] } : { y: 0, opacity: 1 }}
            transition={launching ? { duration: 0.7, times: [0, 0.4, 0.41, 1], ease: 'easeInOut' } : { duration: 0.2 }}
          >
            <FaArrowUp size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default BackToTop
