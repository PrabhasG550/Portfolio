import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { DesktopNavigation, MobileMenuOverlay, MobileTopBar, WorkFilterBar } from './components/Navigation'
import { RainIntro } from './components/RainIntro'
// import { WordRain } from './components/WordRain'
import { InformationSections } from './components/InformationSections'
import { ProjectDetail } from './components/ProjectDetail'
import { ProjectGallery } from './components/ProjectGallery'
import { MobileStatusBar, TabletStatusBar } from './components/StatusBar'
import {
  getProjectBySlug,
  portfolioInfoSections,
  portfolioProjects,
  type Discipline,
} from './data/portfolio'
import { useProjectDetailTheme } from './hooks/useProjectDetailTheme'
import {
  parseDisciplinesFromSearch,
  toggleDisciplineInSearchParams,
} from './lib/workFilterSearchParams'

function App() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <>
      <ScrollToTop />
      {showIntro ? <RainIntro onComplete={() => setShowIntro(false)} /> : null}
      <AppRoutes />
    </>
  )
}

function AppRoutes() {
  return (
    <div className="site-shell">
      <Routes>
        <Route path="/" element={<WorkScreen />} />
        <Route path="/work" element={<WorkScreen />} />
        <Route path="/work/:projectSlug" element={<ProjectDetailScreen />} />
        <Route path="/in-progress" element={<Navigate to="/work" replace />} />
        <Route path="/in-progress/:projectSlug" element={<Navigate to="/work" replace />} />
        <Route path="/category/:slug/:projectSlug" element={<LegacyProjectRedirect />} />
        <Route path="/category/:slug" element={<LegacyCategoryRedirect />} />
        <Route path="/info" element={<InformationScreen />} />
        <Route path="/wiki" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return null
}

function ScreenTransition({ children }: { children: React.ReactNode }) {
  return (
    <main className="screen-root">
      {children}
    </main>
  )
}

function useMenuLock(menuOpen: boolean) {
  useLayoutEffect(() => {
    if (!menuOpen) return

    const html = document.documentElement
    const body = document.body
    const scrollY = window.scrollY
    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
    }
    const topbars = [...document.querySelectorAll<HTMLElement>('.mobile-topbar')].filter(
      (bar) => bar.getClientRects().length > 0,
    )
    const pinned = topbars.map((bar) => {
      const rect = bar.getBoundingClientRect()
      return {
        bar,
        top: rect.top,
        height: rect.height,
        previous: {
          position: bar.style.position,
          top: bar.style.top,
          left: bar.style.left,
          right: bar.style.right,
          width: bar.style.width,
          height: bar.style.height,
          zIndex: bar.style.zIndex,
          boxSizing: bar.style.boxSizing,
        },
        spacer: document.createElement('div'),
      }
    })

    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    body.classList.add('menu-open')

    pinned.forEach((item) => {
      const rect = item.bar.getBoundingClientRect()
      item.spacer.setAttribute('aria-hidden', 'true')
      item.spacer.style.height = `${item.height}px`
      item.spacer.style.width = '100%'
      item.bar.parentElement?.insertBefore(item.spacer, item.bar)
      item.bar.style.position = 'fixed'
      item.bar.style.top = `${item.top}px`
      item.bar.style.left = `${rect.left}px`
      item.bar.style.right = 'auto'
      item.bar.style.width = `${rect.width}px`
      item.bar.style.height = `${item.height}px`
      item.bar.style.zIndex = '40'
      item.bar.style.boxSizing = 'border-box'
    })

    const headerBottom = pinned.reduce(
      (bottom, item) => Math.max(bottom, item.top + item.height),
      0,
    )
    if (headerBottom > 0) {
      html.style.setProperty('--menu-header-bottom', `${headerBottom}px`)
    }

    return () => {
      pinned.forEach((item) => {
        item.spacer.remove()
        item.bar.style.position = item.previous.position
        item.bar.style.top = item.previous.top
        item.bar.style.left = item.previous.left
        item.bar.style.right = item.previous.right
        item.bar.style.width = item.previous.width
        item.bar.style.height = item.previous.height
        item.bar.style.zIndex = item.previous.zIndex
        item.bar.style.boxSizing = item.previous.boxSizing
      })
      html.style.removeProperty('--menu-header-bottom')
      html.style.overflow = previous.htmlOverflow
      body.style.overflow = previous.bodyOverflow
      body.style.position = previous.bodyPosition
      body.style.top = previous.bodyTop
      body.style.left = previous.bodyLeft
      body.style.right = previous.bodyRight
      body.style.width = previous.bodyWidth
      body.classList.remove('menu-open')
      window.scrollTo(0, scrollY)
    }
  }, [menuOpen])
}

function LegacyCategoryRedirect() {
  return <Navigate to="/work" replace />
}

function LegacyProjectRedirect() {
  const { projectSlug = '' } = useParams()
  const project = getProjectBySlug(projectSlug)
  if (!project) {
    return <Navigate to="/work" replace />
  }
  if (project.navCategory === 'in-progress') {
    return <Navigate to="/work" replace />
  }
  return <Navigate to={`/work/${project.slug}`} replace />
}

function WorkScreen() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()
  useMenuLock(menuOpen)

  const disciplineKey = searchParams.toString()
  const selectedDisciplines = useMemo(
    () => parseDisciplinesFromSearch(searchParams),
    [disciplineKey],
  )

  const visibleProjects = useMemo(() => {
    const workOnly = portfolioProjects.filter((p) => p.navCategory !== 'in-progress')
    if (selectedDisciplines.length === 0) return workOnly
    return workOnly.filter((p) => selectedDisciplines.every((d) => p.disciplines.includes(d)))
  }, [selectedDisciplines])

  function toggleDiscipline(d: Discipline) {
    setSearchParams(toggleDisciplineInSearchParams(searchParams, d), { replace: true })
  }

  const workDisciplineFilters = { selected: selectedDisciplines, onToggle: toggleDiscipline }

  return (
    <ScreenTransition>
      <section className="desktop-only desktop-shell category-screen">
        <DesktopNavigation activeWork workDisciplineFilters={workDisciplineFilters} />
        <div className="desktop-content">
          <ProjectGallery projects={visibleProjects} viewport="desktop" />
        </div>
      </section>

      <section className="tablet-only tablet-category-screen">
        <TabletStatusBar />
        <MobileTopBar menuOpen={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
        <WorkFilterBar
          className="work-filter-row--gallery"
          selected={workDisciplineFilters.selected}
          onToggle={workDisciplineFilters.onToggle}
        />
        <ProjectGallery projects={visibleProjects} viewport="tablet" />
        <MobileMenuOverlay
          activeWork
          workDisciplineFilters={workDisciplineFilters}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
      </section>

      <section className="mobile-only mobile-category-screen">
        <MobileStatusBar />
        <MobileTopBar menuOpen={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
        <WorkFilterBar
          className="work-filter-row--gallery"
          selected={workDisciplineFilters.selected}
          onToggle={workDisciplineFilters.onToggle}
        />
        <ProjectGallery projects={visibleProjects} viewport="mobile" />
        <MobileMenuOverlay
          activeWork
          workDisciplineFilters={workDisciplineFilters}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
      </section>
    </ScreenTransition>
  )
}

function ProjectDetailScreen() {
  const { projectSlug = '' } = useParams()
  const project = getProjectBySlug(projectSlug)
  const [menuOpen, setMenuOpen] = useState(false)
  const [thumbFailed, setThumbFailed] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()
  useMenuLock(menuOpen)

  const disciplineKey = searchParams.toString()
  const selectedDisciplines = useMemo(
    () => parseDisciplinesFromSearch(searchParams),
    [disciplineKey],
  )

  function toggleDiscipline(d: Discipline) {
    setSearchParams(toggleDisciplineInSearchParams(searchParams, d), { replace: true })
  }

  const workDisciplineFilters = { selected: selectedDisciplines, onToggle: toggleDiscipline }

  useEffect(() => {
    setThumbFailed(false)
  }, [projectSlug])

  const themeEnabled =
    Boolean(project?.useTechnologyPresentation) &&
    Boolean(project?.thumbnailSrc) &&
    !project?.disableThumbnailShellTheme &&
    !thumbFailed
  const themeStyle = useProjectDetailTheme(project?.thumbnailSrc, themeEnabled)
  const hasShellBackground = Boolean(project?.shellBackgroundColor)
  const themed =
    Boolean(project?.useTechnologyPresentation) &&
    Boolean(project?.thumbnailSrc) &&
    !project?.disableThumbnailShellTheme &&
    !thumbFailed &&
    Object.keys(themeStyle).length > 0

  if (!project || project.navCategory === 'in-progress') {
    return <Navigate to="/work" replace />
  }

  if (projectSlug !== project.slug) {
    const query = searchParams.toString()
    return <Navigate to={`/work/${project.slug}${query ? `?${query}` : ''}`} replace />
  }

  const shellThemed = themed ? ' project-shell--themed' : ''
  const shellBackgroundClass = hasShellBackground ? ' project-shell--bg' : ''
  const shellStyle = themed
    ? {
        ...themeStyle,
        ...(project?.shellBackgroundColor
          ? {
              '--project-surface': project.shellBackgroundColor,
              backgroundColor: project.shellBackgroundColor,
            }
          : {}),
      }
    : project?.shellBackgroundColor
      ? { backgroundColor: project.shellBackgroundColor }
      : undefined
  return (
    <ScreenTransition>
      <section className={`desktop-only desktop-shell${shellThemed}${shellBackgroundClass}`} style={shellStyle}>
        <DesktopNavigation
          activeWork
          workDisciplineFilters={workDisciplineFilters}
        />
        <div className="desktop-content">
          <ProjectDetail
            project={project}
            viewport="desktop"
            thumbFailed={thumbFailed}
            onThumbnailError={() => setThumbFailed(true)}
          />
        </div>
      </section>

      <section className={`tablet-only tablet-category-screen${shellThemed}${shellBackgroundClass}`} style={shellStyle}>
        <TabletStatusBar />
        <MobileTopBar menuOpen={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
        <ProjectDetail
          project={project}
          viewport="tablet"
          thumbFailed={thumbFailed}
          onThumbnailError={() => setThumbFailed(true)}
        />
        <MobileMenuOverlay
          activeWork
          workDisciplineFilters={workDisciplineFilters}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
      </section>

      <section className={`mobile-only mobile-category-screen${shellThemed}${shellBackgroundClass}`} style={shellStyle}>
        <MobileStatusBar />
        <MobileTopBar menuOpen={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
        <ProjectDetail
          project={project}
          viewport="mobile"
          thumbFailed={thumbFailed}
          onThumbnailError={() => setThumbFailed(true)}
        />
        <MobileMenuOverlay
          activeWork
          workDisciplineFilters={workDisciplineFilters}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
      </section>
    </ScreenTransition>
  )
}

function InformationScreen() {
  return (
    <ScreenTransition>
      <section className="desktop-only desktop-shell information-screen">
        <DesktopNavigation activeInfo />
        <div className="desktop-content">
          <InformationSections sections={portfolioInfoSections} viewport="desktop" />
        </div>
      </section>

      <section className="tablet-only tablet-information-screen">
        <TabletStatusBar />
        <MobileTopBar mode="home" />
        <InformationSections sections={portfolioInfoSections} viewport="tablet" />
      </section>

      <section className="mobile-only mobile-information-screen">
        <MobileStatusBar />
        <MobileTopBar mode="home" />
        <InformationSections sections={portfolioInfoSections} viewport="mobile" />
      </section>
    </ScreenTransition>
  )
}

export default App
