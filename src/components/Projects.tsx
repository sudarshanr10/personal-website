import React, { useLayoutEffect, useRef, useState } from 'react'
import { FaChevronDown, FaGithub, FaWallet, FaChalkboardTeacher, FaMapMarkedAlt, FaInstagram, FaGlobe, FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'
import SpotlightCard from './SpotlightCard'
import { fadeUp, FOCUS_RING, Tabs, tabPanelProps } from './ui'

type CategoryName = 'Frontend' | 'Full Stack' | 'Data Science'

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  category: CategoryName
  icon: React.ReactNode
  hexColor: string
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
}

// Order here = order in the "All" view. The featured project gets the wide card.
const PROJECTS: Project[] = [
  {
    id: 2,
    title: 'VINT',
    description: 'A full-stack application for managing personal finances, including expense tracking, budgeting, and multi-account syncing.',
    technologies: ['React', 'TailwindCSS', 'FastAPI', 'PostgreSQL', 'Plaid API', 'Twilio', 'Redis', 'Docker'],
    category: 'Full Stack',
    icon: <FaWallet />,
    hexColor: '#10b981',
    githubUrl: 'https://github.com/sudarshanr10/vint',
    featured: true,
  },
  {
    id: 3,
    title: 'EZSlides',
    description: 'A full-stack AI-powered Speech-to-Slides Presentation application that converts spoken content into professional presentations using cutting-edge AI.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'AWS', 'Google Slides API', 'OpenAI API'],
    category: 'Full Stack',
    icon: <FaChalkboardTeacher />,
    hexColor: '#a855f7',
    githubUrl: 'https://github.com/sidhegde8/ezSlides',
  },
  {
    id: 4,
    title: 'Crime Forecasting System',
    description: 'A data-driven crime forecaster using the Denver Open Data API to process data for hotspot analysis and trend predictions with machine learning.',
    technologies: ['Python', 'NumPy', 'Pandas', 'scikit-learn', 'folium', 'statsmodels', 'SQLite'],
    category: 'Data Science',
    icon: <FaMapMarkedAlt />,
    hexColor: '#f97316',
    githubUrl: 'https://github.com/sudarshanr10/Crime-Forcasting-System',
  },
  {
    id: 5,
    title: 'Insta Analyzer',
    description: 'A privacy-focused Chrome extension that analyzes Instagram follower relationships locally, identifying mutual connections, devoted fans, and non-reciprocal followers with a React dashboard.',
    technologies: ['React', 'JavaScript', 'Chrome Extension', 'GraphQL', 'CSS'],
    category: 'Frontend',
    icon: <FaInstagram />,
    hexColor: '#ec4899',
    githubUrl: 'https://github.com/sudarshanr10/instaanalyzer',
  },
  {
    id: 1,
    title: 'Personal Website',
    description: 'A responsive personal portfolio website built with modern web technologies featuring dark mode, smooth animations, and an intuitive design.',
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'Vite', 'GitHub'],
    category: 'Frontend',
    icon: <FaGlobe />,
    hexColor: '#3b82f6',
    githubUrl: 'https://github.com/sudarshanr10/personal-website',
  },
]

type Filter = 'All' | CategoryName
const FILTERS: Filter[] = ['All', 'Full Stack', 'Data Science', 'Frontend']
const MAX_CHIPS = 4

const ProjectCard = ({ project, wide }: { project: Project; wide: boolean }) => {
  const extra = project.technologies.length - MAX_CHIPS
  const c = project.hexColor
  const [descOpen, setDescOpen] = useState(false)
  const [techOpen, setTechOpen] = useState(false)
  const [clamped, setClamped] = useState(false)
  const descRef = useRef<HTMLParagraphElement>(null)

  const [heights, setHeights] = useState({ collapsed: 0, full: 0 })

  // Measure 3-line height vs full height; only offer "Read more" when it's actually cut off
  useLayoutEffect(() => {
    const el = descRef.current
    if (!el) return
    const measure = () => {
      const lh = parseFloat(getComputedStyle(el).lineHeight) || 22
      const collapsed = Math.round(lh * 3)
      setHeights({ collapsed, full: el.scrollHeight })
      setClamped(el.scrollHeight > collapsed + 1)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const descId = `project-desc-${project.id}`
  const techId = `project-tech-${project.id}`
  const shownTech = techOpen ? project.technologies : project.technologies.slice(0, MAX_CHIPS)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -4 }}
      className={`group h-full ${wide ? 'lg:col-span-2' : ''}`}
      style={{ ['--accent' as string]: c }}
    >
      <SpotlightCard
        spotlightColor={`${c}22`}
        className="h-full flex flex-col rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-[box-shadow,border-color] duration-300 group-hover:border-[color:var(--accent)] group-hover:shadow-[0_12px_40px_-12px_var(--accent)]"
      >
        {/* Cover */}
        <div
          className="relative h-28 overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${c}26 0%, ${c}0d 60%, transparent 100%)` }}
          aria-hidden
        >
          <div
            className="absolute inset-0 opacity-60 transition-transform duration-700 group-hover:translate-x-2 group-hover:-translate-y-1"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, ${c}55 1px, transparent 0)`,
              backgroundSize: '16px 16px',
              maskImage: 'linear-gradient(to bottom, black, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
            }}
          />
          <div
            className="absolute left-6 bottom-4 w-12 h-12 rounded-xl flex items-center justify-center text-2xl text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-4deg]"
            style={{ background: `linear-gradient(135deg, ${c}, ${c}bb)`, boxShadow: `0 8px 24px -6px ${c}99` }}
          >
            {project.icon}
          </div>
        </div>

        {/* Body */}
        <div className="relative z-10 p-6 flex flex-col flex-grow">
          <h3 className="font-display text-xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">
            {project.title}
          </h3>
          <div className="mb-5">
            <div className="relative">
              <p
                id={descId}
                ref={descRef}
                className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed overflow-hidden allow-motion transition-[max-height] duration-300 ease-out"
                style={{ maxHeight: !heights.collapsed ? undefined : descOpen ? heights.full : heights.collapsed }}
              >
                {project.description}
              </p>
              {/* Fade-out hint while collapsed */}
              <div
                aria-hidden
                className={`pointer-events-none absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white dark:from-gray-900 to-transparent transition-opacity duration-300 ${
                  clamped && !descOpen ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
            {(clamped || descOpen) && (
              <button
                onClick={() => setDescOpen(o => !o)}
                aria-expanded={descOpen}
                aria-controls={descId}
                className={`mt-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:text-[color:var(--accent)] transition-colors rounded ${FOCUS_RING}`}
              >
                <span className="inline-flex items-center gap-1">
                  {descOpen ? 'Show less' : 'Read more'}
                  <motion.span animate={{ rotate: descOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="flex" aria-hidden>
                    <FaChevronDown size={9} />
                  </motion.span>
                </span>
              </button>
            )}
          </div>

          <ul id={techId} className="flex flex-wrap gap-1.5 mb-6" aria-label={`Technologies used in ${project.title}`}>
            <AnimatePresence initial={false}>
              {shownTech.map((tech, i) => (
                <motion.li
                  key={tech}
                  layout
                  initial={{ opacity: 0, scale: 0.6, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.12 } }}
                  transition={{ type: 'spring', stiffness: 500, damping: 28, delay: i >= MAX_CHIPS ? (i - MAX_CHIPS) * 0.05 : 0 }}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700/60"
                >
                  {tech}
                </motion.li>
              ))}
            </AnimatePresence>
            {extra > 0 && (
              <motion.li layout>
                <button
                  onClick={() => setTechOpen(o => !o)}
                  aria-expanded={techOpen}
                  aria-controls={techId}
                  aria-label={techOpen ? 'Show fewer technologies' : `Show ${extra} more technologies`}
                  className={`px-2.5 py-1 text-xs font-mono rounded-md text-gray-600 dark:text-gray-400 border border-dashed border-gray-300 dark:border-gray-600 hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] transition-colors ${FOCUS_RING}`}
                >
                  {techOpen ? 'less' : `+${extra}`}
                </button>
              </motion.li>
            )}
          </ul>

          <div className="mt-auto flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} code on GitHub`}
                className={`inline-flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[color:var(--accent)] transition-colors rounded ${FOCUS_RING}`}
              >
                <FaGithub aria-hidden />
                View code
                <FaArrowRight aria-hidden size={11} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo of ${project.title}`}
                className={`inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-[color:var(--accent)] transition-colors rounded ${FOCUS_RING}`}
              >
                Live
                <FaExternalLinkAlt aria-hidden size={10} />
              </a>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  )
}

const Projects = () => {
  const [filter, setFilter] = useState<Filter>('All')
  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter)

  return (
    <section data-section="projects" className="py-28 px-4 bg-transparent transition-colors duration-500 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white dark:from-gray-950 to-transparent pointer-events-none z-20" />

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <motion.div {...fadeUp()} className="text-center mb-12">
          <p className="text-xs font-mono tracking-[0.3em] text-blue-600 dark:text-blue-400 uppercase mb-3">
            — what i've built —
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tighter text-gray-900 dark:text-white">
            Featured <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">Projects</span>
          </h2>
        </motion.div>

        <motion.div {...fadeUp(0.1)}>
          <Tabs
            prefix="projects"
            label="Filter projects by category"
            items={FILTERS.map(f => ({
              id: f,
              label: f,
              count: f === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.category === f).length,
            }))}
            active={filter}
            onChange={setFilter}
            className="mb-12"
          />
        </motion.div>

        <motion.div
          layout
          {...tabPanelProps('projects', filter)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 focus-visible:outline-none"
        >
          <AnimatePresence mode="popLayout">
            {visible.map(project => (
              <ProjectCard key={project.id} project={project} wide={filter === 'All' && !!project.featured} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-950 to-transparent pointer-events-none z-20" />
    </section>
  )
}

export default Projects
