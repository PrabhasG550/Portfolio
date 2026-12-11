import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ALL_DISCIPLINES, DISCIPLINE_LABELS, portfolioProjects, type Discipline } from '../data/portfolio'
import { useWorkProjectsScrollOverflow } from '../hooks/useWorkProjectsScrollOverflow'
import {
  parseDisciplinesFromSearch,
  toggleDisciplineInSearchParams,
  workLinkSearchFromParams,
} from '../lib/workFilterSearchParams'

function BrandMark() {
  return (
    <span className="brand-mark">
      <span className="brand-mark__name">Studio Rain</span>
      <span className="brand-mark__byline">by Prabhas Gade</span>
    </span>
  )
}

function WorkFilterIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M4 6h16M7 12h10M10 18h4"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  )
}

export interface WorkDisciplineFiltersProps {
  selected: Discipline[]
  onToggle: (d: Discipline) => void
}

export function WorkFilterBar({
  selected,
  onToggle,
  className,
}: WorkDisciplineFiltersProps & { className?: string }) {
  return (
    <div
      className={`work-filter-row${className ? ` ${className}` : ''}`}
      role="group"
      aria-label="Filter work by discipline"
    >
      <WorkFilterIcon className="work-filter-row__icon" />
      <div className="work-filter-row__list">
        {ALL_DISCIPLINES.map((d) => {
          const on = selected.includes(d)
          return (
            <button
              key={d}
              type="button"
              className={`work-filter-link${on ? ' is-active' : ''}`}
              aria-pressed={on}
              onClick={() => onToggle(d)}
            >
              {DISCIPLINE_LABELS[d]}
            </button>
          )
        })}
      </div>
    </div>
  )
}

interface DesktopNavigationProps {
  activeWork?: boolean
  activeInfo?: boolean
  workDisciplineFilters?: WorkDisciplineFiltersProps
}

interface NavigationMenuProps {
  variant: 'tablet' | 'mobile'
  showInfo?: boolean
}

interface MobileTopBarProps {
  mode?: 'toggle' | 'home'
  menuOpen?: boolean
  onToggle?: () => void
}

interface MobileMenuOverlayProps {
  open: boolean
  activeWork?: boolean
  onClose: () => void
  workDisciplineFilters?: WorkDisciplineFiltersProps
}

interface SectionLinksProps {
  activeWork?: boolean
  activeInfo?: boolean
  workDisciplineFilters?: WorkDisciplineFiltersProps
  onNavigate?: () => void
}

export function DesktopNavigation({
  activeWork,
  activeInfo,
  workDisciplineFilters,
}: DesktopNavigationProps) {
  return (
    <aside className="desktop-navigation">
      <Link className="site-title" to="/">
        <BrandMark />
      </Link>
      <div className="desktop-navigation__stack">
        <SectionLinks
          activeWork={activeWork}
          activeInfo={activeInfo}
          workDisciplineFilters={workDisciplineFilters}
        />
      </div>
    </aside>
  )
}

export function NavigationMenu({ variant, showInfo = false }: NavigationMenuProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className={`navigation-menu navigation-menu--${variant}`}>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link className="site-title" to="/">
          <BrandMark />
        </Link>
      </motion.div>
      <SectionLinks />
      {showInfo ? (
        <motion.div
          className="navigation-menu__info"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            delay: prefersReducedMotion ? 0 : 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Link className="site-title site-title--footer" to="/info">
            Info/Contact
          </Link>
        </motion.div>
      ) : null}
    </div>
  )
}

export function MobileTopBar({
  mode = 'toggle',
  menuOpen = false,
  onToggle,
}: MobileTopBarProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <header className="mobile-topbar">
      <Link className="site-title mobile-topbar__title" to="/">
        <BrandMark />
      </Link>
      {mode === 'home' ? (
        <motion.div
          className="menu-toggle-motion"
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          whileHover={prefersReducedMotion ? undefined : { rotate: 90 }}
        >
          <Link aria-label="Go back to navigation" className="menu-toggle" to="/">
            <span className="menu-toggle__icon">
              <span className="menu-toggle__glyph">+</span>
            </span>
          </Link>
        </motion.div>
      ) : (
        <motion.button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={onToggle}
          whileHover={prefersReducedMotion ? undefined : { rotate: 90 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          type="button"
        >
          <motion.span
            animate={{ rotate: menuOpen ? 45 : 0 }}
            className="menu-toggle__icon"
            transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="menu-toggle__glyph">+</span>
          </motion.span>
        </motion.button>
      )}
    </header>
  )
}

const menuFade = { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }

export function MobileMenuOverlay({
  open,
  activeWork,
  onClose,
  workDisciplineFilters,
}: MobileMenuOverlayProps) {
  const prefersReducedMotion = useReducedMotion()
  const fade = prefersReducedMotion ? { duration: 0 } : menuFade

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="mobile-menu-overlay"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          transition={fade}
        >
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mobile-menu-overlay__panel"
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
            transition={fade}
          >
            <SectionLinks
              activeWork={activeWork}
              workDisciplineFilters={workDisciplineFilters}
              onNavigate={onClose}
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function SectionLinks({
  activeWork,
  activeInfo,
  workDisciplineFilters,
  onNavigate,
}: SectionLinksProps) {
  const prefersReducedMotion = useReducedMotion()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const workSearchSuffix = workLinkSearchFromParams(searchParams)
  const activeProjectSlug = location.pathname.startsWith('/work/')
    ? decodeURIComponent(location.pathname.slice('/work/'.length))
    : undefined

  const derivedWorkDisciplineFilters = useMemo<WorkDisciplineFiltersProps>(
    () => ({
      selected: parseDisciplinesFromSearch(searchParams),
      onToggle: (d: Discipline) => {
        const next = toggleDisciplineInSearchParams(searchParams, d)
        const onWorkRoute = location.pathname === '/' || location.pathname === '/work' || location.pathname.startsWith('/work/')
        if (onWorkRoute) {
          setSearchParams(next, { replace: true })
          return
        }
        const query = next.toString()
        navigate(`/work${query ? `?${query}` : ''}`)
        onNavigate?.()
      },
    }),
    [location.pathname, navigate, onNavigate, searchParams, setSearchParams],
  )
  const effectiveWorkDisciplineFilters = workDisciplineFilters ?? derivedWorkDisciplineFilters

  const visibleWorkProjects = useMemo(() => {
    const workOnly = portfolioProjects.filter((project) => project.navCategory !== 'in-progress')
    const selected = effectiveWorkDisciplineFilters.selected
    if (selected.length === 0) return workOnly
    return workOnly.filter((project) => selected.every((d) => project.disciplines.includes(d)))
  }, [effectiveWorkDisciplineFilters.selected])

  const workProjectsScrollRef = useRef<HTMLDivElement>(null)
  const [workMeasurePulse] = useState(0)
  const workScrollMeasureKey = useMemo(
    () => `${visibleWorkProjects.map((project) => project.slug).join('|')}::${workMeasurePulse}`,
    [visibleWorkProjects, workMeasurePulse],
  )
  const workProjectsNeedScroll = useWorkProjectsScrollOverflow(
    workProjectsScrollRef,
    true,
    workScrollMeasureKey,
  )

  return (
    <nav className="section-links" aria-label="Primary">
      <motion.div
        className="section-links__work-block section-links__work-block--expanded"
        animate={{ opacity: 1, y: 0 }}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.45,
          delay: prefersReducedMotion ? 0 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={prefersReducedMotion ? undefined : { x: 6 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
      >
        <div className="section-tree section-tree--work-expanded">
          <Link
            className={`section-link${activeWork && !activeProjectSlug ? ' is-active' : ''}`}
            to={`/work${workSearchSuffix}`}
            onClick={() => onNavigate?.()}
          >
            Work
          </Link>
          <WorkFilterBar
            selected={effectiveWorkDisciplineFilters.selected}
            onToggle={effectiveWorkDisciplineFilters.onToggle}
          />
          <div className="section-tree__children section-tree__children--work">
            <div
              ref={workProjectsScrollRef}
              className={`work-projects-scroll${workProjectsNeedScroll ? ' work-projects-scroll--overflows' : ''}`}
            >
              {visibleWorkProjects.map((project, projectIndex) => (
                <motion.div
                  key={project.slug}
                  animate={{ opacity: 1, x: 0 }}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.24,
                    delay: prefersReducedMotion ? 0 : 0.025 * projectIndex,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    className={`project-subsection-link${
                      activeWork && activeProjectSlug === project.slug ? ' is-active' : ''
                    }`}
                    onClick={onNavigate}
                    to={`/work/${project.slug}${workSearchSuffix}`}
                  >
                    {project.title}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="section-links__info-inline"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.45,
          delay: prefersReducedMotion ? 0 : 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={prefersReducedMotion ? undefined : { x: 6 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
      >
        <Link
          className={`section-link section-link--info${activeInfo ? ' is-active' : ''}`}
          onClick={onNavigate}
          to="/info"
        >
          Info/Contact
        </Link>
      </motion.div>
    </nav>
  )
}
