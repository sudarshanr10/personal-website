import { useRef } from 'react'
import HeroDots from './HeroDots'
import { Magnetic } from './ui'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const NAME = 'Sudarshan'

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null)

  // Spring-driven values for 3D photo tilt
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rotateX = useSpring(useTransform(rawY, [-400, 400], [8, -8]), { stiffness: 120, damping: 22 })
  const rotateY = useSpring(useTransform(rawX, [-400, 400], [-8, 8]), { stiffness: 120, damping: 22 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    rawX.set(e.clientX - rect.left - rect.width / 2)
    rawY.set(e.clientY - rect.top - rect.height / 2)
    // CSS variables instead of React state: no re-render on every mouse move
    const el = heroRef.current!
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    el.style.setProperty('--spot', '1')
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
    heroRef.current?.style.setProperty('--spot', '0')
  }

  return (
    <section
      ref={heroRef}
      data-section="home"
      className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12 relative overflow-hidden bg-transparent"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <style>{`
        @keyframes ring-cw  { to { transform: rotate(360deg);  } }
        @keyframes ring-ccw { to { transform: rotate(-360deg); } }
        .ring-cw  { animation: ring-cw  22s linear infinite; }
        .ring-ccw { animation: ring-ccw 14s linear infinite; }
        .ring-glow { animation: ring-cw 8s linear infinite; }
        @keyframes mouse-dot { 0% { transform: translateY(0); opacity: 1 } 70% { transform: translateY(10px); opacity: 0 } 100% { transform: translateY(0); opacity: 0 } }
        .mouse-dot { animation: mouse-dot 1.8s ease-in-out infinite; }
      `}</style>

      {/* Centered aurora */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div style={{
          width: '110%', height: '80%',
          background: 'radial-gradient(ellipse at 50% 45%, rgba(99,102,241,0.13) 0%, rgba(139,92,246,0.07) 40%, transparent 68%)',
        }} />
      </div>

      {/* Interactive dot field */}
      <HeroDots />

      {/* Cursor spotlight (driven by CSS variables) */}
      <div className="absolute inset-0 pointer-events-none" style={{
        opacity: 'var(--spot, 0)',
        transition: 'opacity 0.55s ease',
        background: 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,0.08), transparent 55%)',
      }} />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto w-full">

        {/* Photo: entrance scale → 3D tilt + dual spinning rings */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ perspective: '900px' }}
        >
          <motion.div
            className="relative"
            style={{ rotateX, rotateY }}
          >
            {/* Rotating conic glow */}
            <div
              className="ring-glow absolute rounded-full pointer-events-none"
              style={{
                inset: -10,
                background: 'conic-gradient(from 0deg, #60a5fa, #a78bfa, #f472b6, #fbbf24, #60a5fa)',
                filter: 'blur(18px)',
                opacity: 0.55,
              }}
            />

            {/* Outer CW dashed ring */}
            <div
              className="ring-cw absolute rounded-full pointer-events-none"
              style={{ inset: -26, border: '1px dashed rgba(99,102,241,0.38)' }}
            />

            {/* Inner CCW solid ring */}
            <div
              className="ring-ccw absolute rounded-full pointer-events-none"
              style={{ inset: -12, border: '1px solid rgba(168,85,247,0.32)' }}
            />

            {/* Pulsing glow */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              style={{
                inset: '-16px',
                background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, rgba(167,139,250,0.15) 55%, transparent 75%)',
                filter: 'blur(16px)',
              }}
              animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.06, 1] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
            />

            {/* Gradient ring border + photo */}
            <div
              className="relative rounded-full p-[2.5px]"
              style={{ background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 55%, #f472b6 100%)' }}
            >
              <img
                src="/profpic.JPEG"
                alt="Sudarshan"
                className="w-32 h-32 rounded-full object-cover object-top block"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Descriptor */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="font-mono text-xs text-indigo-400 dark:text-indigo-500 tracking-widest uppercase mb-3 select-none"
        >
          software engineer
        </motion.p>

        {/* Name: letter-by-letter reveal, continuous gradient, hover bounce */}
        <h1
          aria-label="Sudarshan"
          className="mb-5 text-[2.8rem] sm:text-[4.2rem] md:text-[5.8rem] lg:text-[7rem] font-black tracking-tighter leading-[0.95] select-none flex"
        >
          {NAME.split('').map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em]" aria-hidden>
              <motion.span
                className="inline-block cursor-default"
                initial={{ y: '110%', rotate: 8 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.05 }}
                whileHover={{ y: -10, transition: { type: 'spring', stiffness: 500, damping: 12 } }}
                style={{
                  background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899, #8b5cf6, #3b82f6)',
                  backgroundSize: `${NAME.length * 100}% 100%`,
                  backgroundPosition: `${(i / (NAME.length - 1)) * 100}% 0`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Gradient rule */}
        <motion.div
          className="rounded-full mb-10"
          style={{
            height: '1px',
            width: '96px',
            background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.55), rgba(99,102,241,0.55), transparent)',
          }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.55, delay: 0.3 }}
        />

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.42 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <Magnetic>
          <motion.a
            href="mailto:sudarshan86.ramesh@gmail.com"
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px -8px rgba(139,92,246,0.6)' }}
            whileTap={{ scale: 0.96 }}
            className="group relative inline-flex items-center gap-2 px-7 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950 text-white text-sm font-semibold rounded-xl overflow-hidden shadow-lg shadow-violet-500/25"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-violet-600 to-pink-500" />
            <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-violet-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center gap-2">
              <FaEnvelope size={13} />
              Email Me
            </span>
          </motion.a>
          </Magnetic>

          <Magnetic>
          <motion.a
            href="https://github.com/sudarshanr10"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group relative inline-flex items-center gap-2 px-7 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold rounded-xl overflow-hidden transition-colors duration-200 hover:border-transparent"
          >
            <span className="absolute inset-0 bg-gray-900 dark:bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            <span className="relative flex items-center gap-2 group-hover:text-white dark:group-hover:text-gray-900 transition-colors duration-200">
              <FaGithub size={14} />
              GitHub
            </span>
          </motion.a>
          </Magnetic>

          <Magnetic>
          <motion.a
            href="https://www.linkedin.com/in/sudarshan-ramesh-424386204/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group relative inline-flex items-center gap-2 px-7 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-semibold rounded-xl overflow-hidden transition-colors duration-200 hover:border-transparent hover:text-white"
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ background: '#0077b5' }} />
            <span className="relative flex items-center gap-2">
              <FaLinkedin size={14} />
              LinkedIn
            </span>
          </motion.a>
          </Magnetic>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.62 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="w-6 h-10 rounded-full border-2 border-gray-300 dark:border-gray-600 flex justify-center pt-2" aria-hidden>
            <span className="mouse-dot w-1 h-2 rounded-full bg-gradient-to-b from-blue-500 to-violet-500" />
          </span>
          <span className="text-[10px] font-mono tracking-[0.35em] uppercase text-gray-500 dark:text-gray-400">
            scroll
          </span>
        </motion.div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-950 to-transparent pointer-events-none z-20" />
    </section>
  )
}

export default Hero
