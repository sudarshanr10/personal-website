import { useState } from 'react'
import { FaChevronDown } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, FOCUS_RING } from './ui'

const EXPERIENCE = [
  {
    company: 'Capital One',
    position: 'Associate Software Engineer I',
    duration: 'Feb 2027 – Present',
    description: '',
    technologies: [] as string[],
    current: true,
  },
  {
    company: 'Collins Aerospace',
    position: 'Software Engineer I',
    duration: 'May 2026 – Jan 2027',
    description: 'Solipsys Corporation: Mission Systems - Command & Control (C2)',
    technologies: ['Java', 'Maven', 'Git', 'Linux', 'Bash', 'Jira', 'Confluence', 'Crucible', 'Jenkins', 'Samba'],
    current: false,
  },
  {
    company: 'SWBC',
    position: 'Data Engineer Intern',
    duration: 'Jun 2025 – Apr 2026',
    description: 'EDW-Infra team: ELT pipelines & anomaly detection',
    technologies: ['SQL', 'Snowflake', 'dbt', 'SQL Server', 'Azure DevOps Server', 'Snowflake ML', 'CRON'],
    current: false,
  },
  {
    company: 'Ephanti',
    position: 'Software Engineer Intern',
    duration: 'Jun 2024 – Aug 2024',
    description: 'Backend service for chatbot agent: code generation, execution & RAG pipeline',
    technologies: ['Python', 'PostgreSQL', 'Docker', 'Postman', 'OpenAI API', 'PGVector', 'DBeaver', 'LlamaIndex', 'Jira'],
    current: false,
  },
  {
    company: 'Code Ninjas',
    position: 'Code Instructor',
    duration: 'Aug 2021 – Jan 2022',
    description: 'Tutored kids in Computer Science fundamentals',
    technologies: ['JavaScript', 'C#', 'Unity'],
    current: false,
  },
  {
    company: 'Traform',
    position: 'Software Engineer Intern',
    duration: 'Jul 2021 – Dec 2021',
    description: 'Mobile platform team',
    technologies: ['JavaScript', 'React Native', 'TailwindCSS'],
    current: false,
  },
]

const EDUCATION = [
  {
    school: 'Rutgers, The State University of New Jersey — New Brunswick',
    degree: 'B.S. Computer Science',
    years: '2022 – 2026',
    badge: { label: 'Summa Cum Laude', className: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40' },
    courses: ['Principles of Information & Data Management', 'Data Structures', 'Data Management', 'Linear Algebra', 'Data Science', 'Artificial Intelligence', 'Computer Security', 'Internet Technology', 'Discrete Structures', 'Computer Architecture', 'Computer Algorithms'],
    primary: true,
  },
  {
    school: 'South Brunswick High School',
    degree: 'High School Diploma',
    years: '2018 – 2022',
    badge: null,
    courses: ['Mobile App Development', 'VR & Game Development', 'Data Structures', 'AP Computer Science Principles', 'AP Computer Science A'],
    primary: false,
  },
]

const CourseworkToggle = ({ courses, open, onToggle }: {
  courses: string[]
  open: boolean
  onToggle: () => void
}) => (
  <div className="mt-3">
    <button
      onClick={onToggle}
      aria-expanded={open}
      className={`flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors rounded ${FOCUS_RING}`}
    >
      <span>Relevant Coursework</span>
      <motion.span
        animate={{ rotate: open ? 180 : 0 }}
        transition={{ duration: 0.22, ease: 'easeInOut' }}
        style={{ display: 'flex' }}
      >
        <FaChevronDown size={9} aria-hidden />
      </motion.span>
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
          className="overflow-hidden"
        >
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {courses.map((course) => (
              <span
                key={course}
                className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 text-xs rounded-md border border-gray-200 dark:border-gray-700/60"
              >
                {course}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
)

export const WorkTimeline = () => (
    <div className="relative">
      <div className="absolute left-[5px] top-2 bottom-4 w-px bg-gray-200 dark:bg-gray-800" />
      <div className="space-y-10">
        {EXPERIENCE.map((exp, i) => (
          <motion.div key={exp.company} {...fadeUp(i * 0.07)} className="relative pl-8">
            <div className="absolute left-0 top-[5px]">
              {exp.current ? (
                <span className="relative flex h-[11px] w-[11px]">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-40" />
                  <span className="relative inline-flex items-center justify-center rounded-full h-[11px] w-[11px] bg-white dark:bg-gray-950 border-2 border-green-400 dark:border-green-500">
                    <span className="w-[4px] h-[4px] rounded-full bg-green-500" />
                  </span>
                </span>
              ) : (
                <div className="w-[11px] h-[11px] rounded-full bg-white dark:bg-gray-950 border-2 border-gray-300 dark:border-gray-600" />
              )}
            </div>

            <div className="flex items-start justify-between gap-4 mb-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-semibold text-gray-900 dark:text-white">{exp.company}</h4>
                {exp.current && (
                  <span className="px-2 py-0.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-medium rounded-md border border-green-200 dark:border-green-800/40">
                    Current
                  </span>
                )}
              </div>
              <span className="font-mono text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap flex-shrink-0 mt-0.5">
                {exp.duration}
              </span>
            </div>

            <p className="text-sm font-medium text-green-600 dark:text-green-400 mb-1">{exp.position}</p>
            {exp.description && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{exp.description}</p>
            )}

            {exp.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 text-xs rounded-md font-mono border border-gray-200 dark:border-gray-700/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
)

export const EducationTimeline = () => {
  const [openCourses, setOpenCourses] = useState<Record<string, boolean>>({})
  return (
    <div className="relative">
      <div className="absolute left-[5px] top-2 bottom-4 w-px bg-gray-200 dark:bg-gray-800" />
      <div className="space-y-10">
        {EDUCATION.map((edu, i) => (
          <motion.div key={edu.school} {...fadeUp(i * 0.08)} className="relative pl-8">
            <div className={`absolute left-0 top-[5px] w-[11px] h-[11px] rounded-full bg-white dark:bg-gray-950 border-2 ${edu.primary ? 'border-blue-400 dark:border-blue-500' : 'border-gray-300 dark:border-gray-600'}`} />
            <div className="flex items-start justify-between gap-4 mb-1">
              <h4 className="font-semibold text-gray-900 dark:text-white leading-snug">{edu.school}</h4>
              <span className="font-mono text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap flex-shrink-0 mt-0.5">{edu.years}</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{edu.degree}</p>
              {edu.badge && (
                <span className={`px-2 py-0.5 text-xs font-medium rounded-md border ${edu.badge.className}`}>
                  {edu.badge.label}
                </span>
              )}
            </div>
            <CourseworkToggle
              courses={edu.courses}
              open={!!openCourses[edu.school]}
              onToggle={() => setOpenCourses(o => ({ ...o, [edu.school]: !o[edu.school] }))}
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
