import { motion, MotionConfig } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import BackToTop from './components/BackToTop'

const orbs = [
  { w: 600, h: 600, top: '-8%', right: '-4%', color: 'rgba(99,102,241,0.13)', x: [0, 45, -25, 30, 0], y: [0, -35, 55, -20, 0], scale: [1, 1.1, 0.93, 1.06, 1], duration: 22, delay: 0 },
  { w: 520, h: 520, bottom: '2%', left: '-6%', color: 'rgba(168,85,247,0.11)', x: [0, -35, 45, -18, 0], y: [0, 45, -35, 22, 0], scale: [1, 0.94, 1.1, 0.98, 1], duration: 27, delay: 3 },
  { w: 420, h: 420, top: '38%', left: '32%', color: 'rgba(236,72,153,0.09)', x: [0, 55, -45, 22, 0], y: [0, -45, 35, -12, 0], scale: [1, 1.08, 0.96, 1.04, 1], duration: 19, delay: 6 },
  { w: 460, h: 460, top: '8%', left: '8%', color: 'rgba(56,189,248,0.08)', x: [0, -28, 38, -12, 0], y: [0, 28, -38, 16, 0], scale: [1, 1.05, 0.97, 1.03, 1], duration: 24, delay: 9 },
  { w: 360, h: 360, bottom: '18%', right: '8%', color: 'rgba(99,102,241,0.10)', x: [0, 32, -22, 12, 0], y: [0, -22, 42, -16, 0], scale: [1, 0.96, 1.07, 1.01, 1], duration: 21, delay: 13 },
]

const AnimatedBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-70 dark:opacity-100" aria-hidden>
    {orbs.map((o, i) => (
      <motion.div
        key={i}
        className="bg-orb absolute rounded-full"
        style={{
          width: o.w,
          height: o.h,
          top: o.top,
          bottom: o.bottom,
          left: o.left,
          right: o.right,
          background: `radial-gradient(circle, ${o.color} 0%, transparent 65%)`,
          willChange: 'transform',
        }}
        animate={{ x: o.x, y: o.y, scale: o.scale }}
        transition={{ duration: o.duration, repeat: Infinity, ease: 'easeInOut', delay: o.delay }}
      />
    ))}
  </div>
)

function App() {
  return (
    <MotionConfig reducedMotion="never">
    <div className="bg-white dark:bg-gray-950 transition-colors duration-500">
      <a href="#content" className={`skip-link px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold shadow-lg`} onClick={(e) => { e.preventDefault(); document.getElementById('content')?.focus(); document.getElementById('content')?.scrollIntoView({ behavior: 'smooth' }) }}>
        Skip to content
      </a>
      <AnimatedBackground />
      <div className="grain fixed inset-0 pointer-events-none z-[1]" aria-hidden />
      <div
        className="hidden md:block fixed top-0 left-0 right-0 h-20 pointer-events-none z-[45]"
        style={{
          backdropFilter: 'blur(5px)',
          WebkitBackdropFilter: 'blur(5px)',
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
        }}
      />
      <div
        className="hidden md:block fixed bottom-0 left-0 right-0 h-20 pointer-events-none z-[45]"
        style={{
          backdropFilter: 'blur(5px)',
          WebkitBackdropFilter: 'blur(5px)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 100%)',
        }}
      />
      <Navbar />
      <main id="content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Projects />
      </main>
      <BackToTop />
      <footer className="relative z-10 py-10 text-center border-t border-gray-100 dark:border-gray-800">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Want to chat? Reach out.</p>
        <div className="flex justify-center gap-5 mb-5 text-gray-500 dark:text-gray-400">
          <a href="mailto:sudarshan86.ramesh@gmail.com" aria-label="Email" className="hover:text-blue-500 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950"><FaEnvelope size={18} /></a>
          <a href="https://github.com/sudarshanr10" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-gray-900 dark:hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950"><FaGithub size={18} /></a>
          <a href="https://www.linkedin.com/in/sudarshan-ramesh-424386204/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[#0077b5] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950"><FaLinkedin size={18} /></a>
        </div>
        <p className="text-xs font-mono text-gray-400 dark:text-gray-600">
          © {new Date().getFullYear()} Sudarshan · Built with React
        </p>
      </footer>
    </div>
    </MotionConfig>
  )
}

export default App
