import React, { Suspense, lazy, useState } from 'react'
import ProfileCard from './ProfileCard'
import { WorkTimeline, EducationTimeline } from './Timelines'
import { FaDatabase, FaJava, FaHeart, FaBriefcase, FaGraduationCap, FaPlay, FaPause } from 'react-icons/fa'
import {
  SiPython, SiJavascript, SiR, SiHtml5, SiCss3, SiCsharp,
  SiC, SiReact, SiFastapi, SiSpringboot, SiSnowflake, SiDbt, SiPostman,
  SiDocker, SiKubernetes, SiTerraform, SiPostgresql, SiAndroidstudio,
  SiGit, SiFlask, SiTensorflow, SiPytorch, SiJunit5, SiPandas, SiNumpy, SiLinux,
} from 'react-icons/si'
import { motion } from 'framer-motion'
import { fadeUp, FOCUS_RING, Tabs, tabPanelProps } from './ui'

// Food data + rankings load only when the Life tab is opened
const Life = lazy(() => import('./Life'))

const PROFILE_PIC = '/nycpic.webp'

const TECH_STACK: { icon: React.ReactNode; label: string }[] = [
  { icon: <SiPython style={{ color: '#3776AB' }} />, label: 'Python' },
  { icon: <SiJavascript style={{ color: '#F7DF1E' }} />, label: 'JavaScript' },
  { icon: <SiR style={{ color: '#276DC3' }} />, label: 'R' },
  { icon: <FaJava style={{ color: '#007396' }} />, label: 'Java' },
  { icon: <FaDatabase style={{ color: '#336791' }} />, label: 'SQL' },
  { icon: <SiHtml5 style={{ color: '#E34F26' }} />, label: 'HTML' },
  { icon: <SiCss3 style={{ color: '#1572B6' }} />, label: 'CSS' },
  { icon: <SiCsharp style={{ color: '#239120' }} />, label: 'C#' },
  { icon: <SiC style={{ color: '#A8B9CC' }} />, label: 'C' },
  { icon: <SiReact style={{ color: '#61DAFB' }} />, label: 'React' },
  { icon: <SiFastapi style={{ color: '#009688' }} />, label: 'FastAPI' },
  { icon: <SiSpringboot style={{ color: '#6DB33F' }} />, label: 'Spring Boot' },
  { icon: <SiSnowflake style={{ color: '#29B5E8' }} />, label: 'Snowflake' },
  { icon: <SiDbt style={{ color: '#FF694B' }} />, label: 'dbt' },
  { icon: <SiPostman style={{ color: '#FF6C37' }} />, label: 'Postman' },
  { icon: <SiDocker style={{ color: '#2496ED' }} />, label: 'Docker' },
  { icon: <SiKubernetes style={{ color: '#326CE5' }} />, label: 'Kubernetes' },
  { icon: <SiTerraform style={{ color: '#7B42BC' }} />, label: 'Terraform' },
  { icon: <SiPostgresql style={{ color: '#336791' }} />, label: 'PostgreSQL' },
  { icon: <SiAndroidstudio style={{ color: '#3DDC84' }} />, label: 'Android Studio' },
  { icon: <SiGit style={{ color: '#F05032' }} />, label: 'Git' },
  { icon: <SiFlask className="text-gray-800 dark:text-gray-200" />, label: 'Flask' },
  { icon: <SiTensorflow style={{ color: '#FF6F00' }} />, label: 'TensorFlow' },
  { icon: <SiPytorch style={{ color: '#EE4C2C' }} />, label: 'PyTorch' },
  { icon: <SiJunit5 style={{ color: '#25A162' }} />, label: 'JUnit' },
  { icon: <SiPandas style={{ color: '#150458' }} />, label: 'Pandas' },
  { icon: <SiNumpy style={{ color: '#013243' }} />, label: 'NumPy' },
  { icon: <SiLinux style={{ color: '#FCC624' }} />, label: 'Linux' },
]

const TABS = [
  { id: 'experience', label: 'Experience', icon: <FaBriefcase size={13} />, gradient: 'from-green-500 to-teal-500' },
  { id: 'education', label: 'Education', icon: <FaGraduationCap size={14} />, gradient: 'from-blue-500 to-violet-500' },
  { id: 'life', label: 'Life', icon: <FaHeart size={12} />, gradient: 'from-orange-500 to-pink-500' },
] as const

type TabId = typeof TABS[number]['id']

const AboutTabs = () => {
  const [tab, setTab] = useState<TabId>('experience')

  return (
    <motion.div {...fadeUp(0.0)}>
      <Tabs
        prefix="about"
        label="About sections"
        items={TABS.map(t => ({ ...t, id: t.id as TabId }))}
        active={tab}
        onChange={setTab}
        className="mb-10"
      />

      <motion.div
        key={tab}
        {...tabPanelProps('about', tab)}
        className="rounded-xl focus-visible:outline-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15 }}
      >
        {tab === 'experience' && <WorkTimeline />}
        {tab === 'education' && <EducationTimeline />}
        {tab === 'life' && (
          <Suspense fallback={<p className="text-center text-sm text-gray-500 dark:text-gray-400 py-10">Loading…</p>}>
            <Life />
          </Suspense>
        )}
      </motion.div>
    </motion.div>
  )
}

const TechCarousel = () => {
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const running = !paused && !hovered

  return (
    <div className="relative">
      <div className="flex items-center justify-center gap-3 mb-4">
        <p className="text-xs font-mono text-gray-500 dark:text-gray-500 uppercase tracking-widest">Technologies</p>
        <button
          onClick={() => setPaused(p => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Play technologies carousel' : 'Pause technologies carousel'}
          className={`w-6 h-6 flex items-center justify-center rounded-full border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors ${FOCUS_RING}`}
        >
          {paused ? <FaPlay size={8} aria-hidden /> : <FaPause size={8} aria-hidden />}
        </button>
      </div>
      <div
        className="overflow-hidden w-full"
        style={{ maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <div
          className="marquee flex gap-4 w-max"
          style={{ animationPlayState: running ? 'running' : 'paused' }}
          role="list"
          aria-label="Technologies I use"
        >
          {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
            <div
              key={i}
              role={i < TECH_STACK.length ? 'listitem' : undefined}
              aria-label={i < TECH_STACK.length ? tech.label : undefined}
              aria-hidden={i >= TECH_STACK.length || undefined}
              title={tech.label}
              className="flex flex-col items-center gap-1.5 px-4 py-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm whitespace-nowrap"
              style={{ minWidth: 64 }}
            >
              <span className="text-2xl" aria-hidden>{tech.icon}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const About = () => {
  return (
    <section data-section="about" className="py-28 px-4 bg-transparent transition-colors duration-500 min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white dark:from-gray-950 to-transparent pointer-events-none z-20" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-950 to-transparent pointer-events-none z-20" />

      <div className="max-w-4xl mx-auto w-full relative z-10">

        {/* Title */}
        <motion.div {...fadeUp()} className="text-center mb-16">
          <p className="text-xs font-mono tracking-[0.3em] text-blue-600 dark:text-blue-400 uppercase mb-3">
            — who i am —
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tighter text-gray-900 dark:text-white">
            About <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">Me</span>
          </h2>
        </motion.div>

        {/* Bio */}
        <motion.div {...fadeUp(0.05)} className="flex flex-col lg:flex-row gap-12 items-center mb-16">
          <div className="flex-shrink-0 mx-auto lg:mx-0">
            <ProfileCard
              avatarUrl={PROFILE_PIC}
              miniAvatarUrl={PROFILE_PIC}
              name="Sudarshan"
              title="Software Engineer"
              handle="sudarshanr10"
              status="Incoming @ Capital One"
              behindGlowEnabled
              behindGlowColor="rgba(99, 102, 241, 0.45)"
              onContactClick={() => window.open('mailto:sudarshan86.ramesh@gmail.com')}
            />
          </div>
          <div className="flex-1">
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
              <div className="pl-8 space-y-5">
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  Hey, I'm Sudarshan, an upcoming software engineer at Capital One. I've always loved understanding how things work, and being a logical person is a big part of what drives my passion for building software. I'm especially into backend development and machine learning.
                </p>
                <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                  Outside of work, I'm a big food lover and I love to cook. I'm really into bodybuilding and I'm working toward competing someday. I also love soccer, gaming, and anime, and lately I've been getting into traveling.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tech carousel */}
        <motion.div {...fadeUp(0.1)} className="mb-16">
          <TechCarousel />
        </motion.div>

        {/* ── Experience / Education / Life tabs ─── */}
        <AboutTabs />

      </div>
    </section>
  )
}

export default About
