import { Suspense, useEffect, useState } from 'react';
import { ChevronLeft, LoaderCircle, Menu, X } from 'lucide-react';

import {
  FONT_SCALES,
  FONT_SCALE_META,
  useFontScale,
  type FontScale,
} from '../../core/fontScale';
import {
  HEADER_DEFAULT_SUBTITLE,
  MODULE_REGISTRY,
  NAV_SECTION_LABEL,
  resolveModule,
  type NavSection,
  type TrainingModuleDescriptor,
} from '../../core/moduleRegistry';
import { AppLink, navigate, usePathname } from '../../core/router';
import { toggleSidebarCollapsed, useSidebarCollapsed } from '../../core/sidebarState';
import { MODULE_STATUS_META } from '../copy/statusDictionary';
import { UI_COPY } from '../copy/uiDictionary';
import { AmbientAurora } from './AmbientAurora';
import { BrandLogo } from './BrandLogo';
import { ToastStack } from './ToastStack';
import { AppIcon } from './ui/AppIcon';
import { Button, IconButton } from './ui/Button';
import { Card } from './ui/Card';
import { SegmentedControl, type SegmentedOption } from './ui/SegmentedControl';
import { StatusBadge } from './ui/StatusBadge';
import { Tooltip } from './ui/Tooltip';

const SECTION_ORDER: readonly NavSection[] = ['inicio', 'modulos'];
const FONT_OPTIONS: readonly SegmentedOption<FontScale>[] = FONT_SCALES.map((scale) => ({
  value: scale,
  label: FONT_SCALE_META[scale].short,
}));

function groupBySection(): Array<[NavSection, TrainingModuleDescriptor[]]> {
  return SECTION_ORDER.map((section): [NavSection, TrainingModuleDescriptor[]] => [
    section,
    MODULE_REGISTRY.filter((m) => m.section === section),
  ]);
}

function RouteFallback() {
  return (
    <div className="flex items-center gap-2 p-8 text-text-muted" role="status">
      <AppIcon icon={LoaderCircle} className="cv-spin" />
      <span className="text-sm">Cargando módulo…</span>
    </div>
  );
}

function NotFoundView() {
  return (
    <section className="mx-auto max-w-2xl p-6">
      <Card className="flex flex-col items-center gap-3 p-8 text-center">
        <h1 className="text-xl font-semibold text-text-primary">Módulo no encontrado</h1>
        <p className="text-sm text-text-secondary">
          La ruta solicitada no corresponde a ningún módulo disponible de {UI_COPY.brand.title}.
        </p>
        <Button variant="primary" onClick={() => navigate('/')}>
          {UI_COPY.actions.backHome}
        </Button>
      </Card>
    </section>
  );
}

export function AppShell() {
  const pathname = usePathname();
  const collapsed = useSidebarCollapsed();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [fontScale, setFontScale] = useFontScale();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        toggleSidebarCollapsed();
      }
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const currentModule = resolveModule(pathname);
  const headerSubtitle =
    currentModule && currentModule.path !== '/'
      ? `${UI_COPY.brand.program} · ${currentModule.shortLabel}`
      : HEADER_DEFAULT_SUBTITLE;

  return (
    <div
      className="cv-shell"
      data-sidebar-collapsed={collapsed ? 'true' : 'false'}
      data-mobile-open={mobileOpen ? 'true' : 'false'}
    >
      <a href="#contenido" className="cv-skip-link">
        {UI_COPY.nav.skipToContent}
      </a>

      <header className="cv-header">
        <div className="cv-brand-slot" data-collapsed={collapsed ? 'true' : 'false'}>
          <div className="flex items-center gap-2">
            <IconButton
              className="cv-mobile-menu-btn"
              label={mobileOpen ? UI_COPY.nav.closeMobileMenu : UI_COPY.nav.openMobileMenu}
              icon={mobileOpen ? X : Menu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            />
            <BrandLogo collapsed={collapsed} />
          </div>
        </div>

        <div className="cv-header-bar">
          <span className="cv-header-subtitle">{headerSubtitle}</span>

          <div className="ml-auto flex flex-none items-center gap-3">
            <div className="hidden sm:block">
              <SegmentedControl
                value={fontScale}
                options={FONT_OPTIONS}
                onChange={setFontScale}
                ariaLabel="Tamaño de letra"
              />
            </div>
            <img
              src="./logo.png"
              alt={UI_COPY.brand.company}
              className="h-8 w-auto object-contain"
            />
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="cv-mobile-backdrop"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className="cv-sidebar" aria-label="Navegación principal">
        <button
          type="button"
          className="cv-sidebar-handle"
          onClick={toggleSidebarCollapsed}
          aria-expanded={!collapsed}
          aria-label={collapsed ? UI_COPY.nav.expandSidebar : UI_COPY.nav.collapseSidebar}
          title={collapsed ? UI_COPY.nav.expandSidebar : UI_COPY.nav.collapseSidebar}
        >
          <AppIcon icon={ChevronLeft} size={16} />
        </button>

        <div className="cv-sidebar-scroll">
          <nav className="flex flex-col gap-4">
            {groupBySection().map(([section, modules], sectionIdx) => (
              <div key={section} className="flex flex-col gap-1">
                {!collapsed ? (
                  <h2 className="px-3 text-xs font-semibold text-text-muted">
                    {NAV_SECTION_LABEL[section]}
                  </h2>
                ) : (
                  sectionIdx > 0 && <div className="cv-nav-divider" aria-hidden="true" />
                )}
                <ul className="flex flex-col gap-1">
                  {modules.map((mod) => {
                    if (mod.comingSoon) {
                      const comingSoonItem = (
                        <span
                          className="cv-nav-item"
                          aria-disabled="true"
                          title={`${mod.label} (${MODULE_STATUS_META.comingSoon.label})`}
                        >
                          <AppIcon icon={mod.icon} size={18} />
                          {!collapsed && (
                            <span className="flex min-w-0 flex-1 items-center justify-between gap-2">
                              <span className="truncate">{mod.shortLabel}</span>
                              <StatusBadge meta={MODULE_STATUS_META.comingSoon} />
                            </span>
                          )}
                        </span>
                      );
                      return (
                        <li key={mod.id}>
                          {collapsed ? (
                            <Tooltip content={`${mod.label} · Próximamente`} side="right">
                              {comingSoonItem}
                            </Tooltip>
                          ) : (
                            comingSoonItem
                          )}
                        </li>
                      );
                    }

                    const navAnchor = (
                      <AppLink
                        to={mod.path}
                        className="cv-nav-item"
                        title={mod.label}
                        aria-label={mod.label}
                        aria-current={mod.path === pathname ? 'page' : undefined}
                      >
                        <AppIcon icon={mod.icon} size={18} />
                        {!collapsed && <span className="truncate">{mod.shortLabel}</span>}
                      </AppLink>
                    );

                    return (
                      <li key={mod.id}>
                        {collapsed ? (
                          <Tooltip content={mod.label} side="right">
                            {navAnchor}
                          </Tooltip>
                        ) : (
                          navAnchor
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          {!collapsed && (
            <div className="space-y-3 border-t border-border-subtle pt-3">
              <div className="sm:hidden">
                <p className="mb-1 text-xs font-semibold text-text-muted">Tamaño de letra</p>
                <SegmentedControl
                  value={fontScale}
                  options={FONT_OPTIONS}
                  onChange={setFontScale}
                  ariaLabel="Tamaño de letra móvil"
                />
              </div>
              <p className="px-2 text-xs text-text-muted">
                {UI_COPY.brand.shortCompany} · {UI_COPY.brand.versionLabel}
              </p>
            </div>
          )}
        </div>
      </aside>

      <main id="contenido" tabIndex={-1} className="cv-main cv-ambient-canvas">
        <AmbientAurora />
        <div key={pathname} className="cv-route-stage mx-auto w-full max-w-6xl p-4 sm:p-6 lg:p-8">
          <Suspense fallback={<RouteFallback />}>
            {currentModule && currentModule.component ? (
              <currentModule.component title={currentModule.label} icon={currentModule.icon} />
            ) : (
              <NotFoundView />
            )}
          </Suspense>
        </div>
      </main>

      <ToastStack />
    </div>
  );
}
