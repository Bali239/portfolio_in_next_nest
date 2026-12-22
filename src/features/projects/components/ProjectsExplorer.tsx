'use client';

import {
  ChevronDown,
  Layers3,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import type { Project } from '@/lib/api/projects';
import { ProjectCard } from './ProjectCard';

interface TechItem {
  key: string;
  label: string;
  totalCount: number;
}

interface TechGroup {
  name: string;
  items: TechItem[];
}

const INITIAL_GROUP_LIMIT = 6;

type SortOption = 'default' | 'newest';

function formatTypeLabel(type: string) {
  const normalized = type.trim().toLowerCase();
  if (normalized === 'ai' || normalized === 'ml') {
    return normalized.toUpperCase();
  }
  return type
    .trim()
    .replaceAll('-', ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function collectProjectTechKeys(project: Project): Set<string> {
  const values = [
    ...(project.technologies ?? []),
    ...(project.libraries ?? []),
    ...(project.stack?.frontend ?? []),
    ...(project.stack?.backend ?? []),
    ...(project.stack?.aiMl ?? []),
    ...(project.stack?.database ?? []),
    ...(project.stack?.infrastructure ?? []),
    ...(project.stack?.tools ?? []),
  ];

  const keys = new Set<string>();
  for (const val of values) {
    const cleaned = val?.trim().toLowerCase();
    if (cleaned) keys.add(cleaned);
  }
  return keys;
}

function buildTechGroups(projects: Project[]): TechGroup[] {
  const layers: Array<{
    name: string;
    extract: (p: Project) => string[] | undefined;
  }> = [
    { name: 'Frontend', extract: (p) => p.stack?.frontend },
    { name: 'Backend', extract: (p) => p.stack?.backend },
    { name: 'AI / ML', extract: (p) => p.stack?.aiMl },
    { name: 'Database', extract: (p) => p.stack?.database },
    { name: 'Infrastructure', extract: (p) => p.stack?.infrastructure },
  ];

  const assignedKeys = new Set<string>();
  const globalCounts = new Map<string, number>();

  for (const project of projects) {
    for (const key of collectProjectTechKeys(project)) {
      globalCounts.set(key, (globalCounts.get(key) ?? 0) + 1);
    }
  }

  const sortByUsage = (a: TechItem, b: TechItem) =>
    b.totalCount - a.totalCount || a.label.localeCompare(b.label);

  const groups: TechGroup[] = [];

  for (const layer of layers) {
    const map = new Map<string, string>();
    for (const project of projects) {
      for (const item of layer.extract(project) ?? []) {
        const label = item?.trim();
        if (!label) continue;
        const key = label.toLowerCase();
        if (!map.has(key)) {
          map.set(key, label);
          assignedKeys.add(key);
        }
      }
    }
    if (map.size > 0) {
      groups.push({
        name: layer.name,
        items: [...map.entries()]
          .map(([key, label]) => ({
            key,
            label,
            totalCount: globalCounts.get(key) ?? 0,
          }))
          .sort(sortByUsage),
      });
    }
  }

  // Remaining technologies, libraries, and tools not already grouped
  const otherMap = new Map<string, string>();
  for (const project of projects) {
    const remaining = [
      ...(project.libraries ?? []),
      ...(project.stack?.tools ?? []),
      ...(project.technologies ?? []),
    ];
    for (const item of remaining) {
      const label = item?.trim();
      if (!label) continue;
      const key = label.toLowerCase();
      if (!assignedKeys.has(key) && !otherMap.has(key)) {
        otherMap.set(key, label);
      }
    }
  }

  if (otherMap.size > 0) {
    groups.push({
      name: 'Libraries & Tools',
      items: [...otherMap.entries()]
        .map(([key, label]) => ({
          key,
          label,
          totalCount: globalCounts.get(key) ?? 0,
        }))
        .sort(sortByUsage),
    });
  }

  return groups;
}

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedType = (searchParams.get('type') || 'all').toLowerCase();
  const selectedTechs = useMemo(() => {
    const raw = searchParams.get('tech') || '';
    return raw
      .split(',')
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);
  }, [searchParams]);

  const urlQuery = searchParams.get('q') || '';
  const sortParam = (searchParams.get('sort') || 'default') as SortOption;
  const activeSort: SortOption = sortParam === 'newest' ? 'newest' : 'default';

  const [searchInput, setSearchInput] = useState(urlQuery);
  const [stackOpen, setStackOpen] = useState(selectedTechs.length > 0);
  const [techFilterInput, setTechFilterInput] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  // Precompute normalized tech sets and searchable text for each project
  const indexedProjects = useMemo(() => {
    return projects.map((project) => {
      const techKeys = collectProjectTechKeys(project);
      const types = new Set(
        (project.projectTypes ?? [])
          .map((t) => t?.trim().toLowerCase())
          .filter(Boolean),
      );
      const searchCorpus = [
        project.name,
        project.summary,
        project.category,
        ...types,
        ...techKeys,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return { project, techKeys, types, searchCorpus };
    });
  }, [projects]);

  const projectTypes = useMemo(() => {
    const map = new Map<string, string>();
    for (const { project } of indexedProjects) {
      for (const rawType of project.projectTypes ?? []) {
        const cleaned = rawType?.trim();
        if (!cleaned) continue;
        const key = cleaned.toLowerCase();
        if (!map.has(key)) {
          map.set(key, formatTypeLabel(cleaned));
        }
      }
    }
    return [...map.entries()].map(([key, label]) => ({ key, label }));
  }, [indexedProjects]);

  const techGroups = useMemo(() => buildTechGroups(projects), [projects]);

  const techLabelByKey = useMemo(() => {
    const map = new Map<string, string>();
    for (const group of techGroups) {
      for (const item of group.items) {
        map.set(item.key, item.label);
      }
    }
    return map;
  }, [techGroups]);

  const updateUrl = (updates: {
    type?: string;
    tech?: string[];
    q?: string;
    sort?: SortOption;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    if (updates.type !== undefined) {
      if (updates.type === 'all' || !updates.type) {
        params.delete('type');
      } else {
        params.set('type', updates.type);
      }
    }

    if (updates.tech !== undefined) {
      if (updates.tech.length === 0) {
        params.delete('tech');
      } else {
        params.set('tech', updates.tech.join(','));
      }
    }

    if (updates.q !== undefined) {
      if (!updates.q.trim()) {
        params.delete('q');
      } else {
        params.set('q', updates.q.trim());
      }
    }

    if (updates.sort !== undefined) {
      if (updates.sort === 'default') {
        params.delete('sort');
      } else {
        params.set('sort', updates.sort);
      }
    }

    const queryString = params.toString();
    const nextUrl = queryString ? `${pathname}?${queryString}` : pathname;
    router.replace(nextUrl, { scroll: false });
  };

  const normalizedQuery = searchInput.trim().toLowerCase();

  // Filtered projects
  const filteredProjects = useMemo(() => {
    const matched = indexedProjects
      .filter(({ types, techKeys, searchCorpus }) => {
        if (selectedType !== 'all' && !types.has(selectedType)) {
          return false;
        }
        if (
          selectedTechs.length > 0 &&
          !selectedTechs.every((tech) => techKeys.has(tech))
        ) {
          return false;
        }
        if (normalizedQuery && !searchCorpus.includes(normalizedQuery)) {
          return false;
        }
        return true;
      })
      .map((entry) => entry.project);

    if (activeSort === 'newest') {
      return [...matched].sort((a, b) => {
        const yearDiff = (b.year ?? 0) - (a.year ?? 0);
        if (yearDiff !== 0) return yearDiff;
        return (
          new Date(b.createdAt ?? 0).getTime() -
          new Date(a.createdAt ?? 0).getTime()
        );
      });
    }

    return matched;
  }, [
    indexedProjects,
    selectedType,
    selectedTechs,
    normalizedQuery,
    activeSort,
  ]);

  // Faceted count per Project Type (ignoring current selectedType, respecting tech + search)
  const typeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    let totalMatching = 0;

    for (const { types, techKeys, searchCorpus } of indexedProjects) {
      if (
        selectedTechs.length > 0 &&
        !selectedTechs.every((tech) => techKeys.has(tech))
      ) {
        continue;
      }
      if (normalizedQuery && !searchCorpus.includes(normalizedQuery)) {
        continue;
      }
      totalMatching += 1;
      for (const type of types) {
        counts.set(type, (counts.get(type) ?? 0) + 1);
      }
    }

    return { totalMatching, counts };
  }, [indexedProjects, selectedTechs, normalizedQuery]);

  // Faceted count per Tech item (respecting current type + search + already selected techs)
  const techCounts = useMemo(() => {
    const counts = new Map<string, number>();

    for (const { types, techKeys, searchCorpus } of indexedProjects) {
      if (selectedType !== 'all' && !types.has(selectedType)) continue;
      if (normalizedQuery && !searchCorpus.includes(normalizedQuery)) continue;
      if (
        selectedTechs.length > 0 &&
        !selectedTechs.every((tech) => techKeys.has(tech))
      ) {
        continue;
      }

      for (const key of techKeys) {
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }

    return counts;
  }, [indexedProjects, selectedType, selectedTechs, normalizedQuery]);

  const hasActiveFilters =
    selectedType !== 'all' ||
    selectedTechs.length > 0 ||
    normalizedQuery.length > 0 ||
    activeSort !== 'default';

  function handleTypeSelect(typeKey: string) {
    updateUrl({ type: typeKey });
  }

  function handleTechToggle(techKey: string) {
    const next = selectedTechs.includes(techKey)
      ? selectedTechs.filter((t) => t !== techKey)
      : [...selectedTechs, techKey];
    updateUrl({ tech: next });
  }

  function handleSearchChange(value: string) {
    setSearchInput(value);
    updateUrl({ q: value });
  }

  function handleResetAll() {
    setSearchInput('');
    updateUrl({ type: 'all', tech: [], q: '', sort: 'default' });
  }

  const normalizedTechQuery = techFilterInput.trim().toLowerCase();

  const visibleTechGroups = useMemo(() => {
    return techGroups
      .map((group) => {
        if (normalizedTechQuery) {
          const matched = group.items.filter((item) =>
            item.label.toLowerCase().includes(normalizedTechQuery),
          );
          return {
            name: group.name,
            items: matched,
            hiddenCount: 0,
            isExpanded: true,
          };
        }

        const isExpanded = Boolean(expandedGroups[group.name]);
        if (isExpanded || group.items.length <= INITIAL_GROUP_LIMIT) {
          return {
            name: group.name,
            items: group.items,
            hiddenCount: 0,
            isExpanded,
          };
        }

        const topItems = group.items.slice(0, INITIAL_GROUP_LIMIT);
        const topKeys = new Set(topItems.map((i) => i.key));
        const extraSelected = group.items.filter(
          (i) => !topKeys.has(i.key) && selectedTechs.includes(i.key),
        );
        const shown = [...topItems, ...extraSelected];

        return {
          name: group.name,
          items: shown,
          hiddenCount: group.items.length - shown.length,
          isExpanded: false,
        };
      })
      .filter((group) => group.items.length > 0);
  }, [techGroups, normalizedTechQuery, expandedGroups, selectedTechs]);

  function toggleGroupExpand(groupName: string) {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupName]: !prev[groupName],
    }));
  }

  return (
    <div>
      {/* Archive bar with live count & sort */}
      <div
        className="flex min-h-[54px] flex-wrap items-center justify-between gap-4 border-y border-[rgba(244,242,238,0.16)] py-2.5"
        data-reveal
      >
        <div className="flex items-center gap-3">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#f06445]"
            aria-hidden="true"
          />
          <h2 className="m-0 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#d4d0ca]">
            Project archive
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#77736d]">
              Sort:
            </span>
            <button
              type="button"
              onClick={() =>
                updateUrl({
                  sort: activeSort === 'default' ? 'newest' : 'default',
                })
              }
              className="cursor-pointer font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-[#d4d0ca] transition-colors hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f06445]"
            >
              {activeSort === 'newest' ? 'Newest first' : 'Featured / Default'}
            </button>
          </div>

          <p
            className="m-0 font-mono text-[9px] uppercase tracking-[0.08em] text-[#85837f]"
            aria-live="polite"
          >
            {hasActiveFilters
              ? `Showing ${String(filteredProjects.length).padStart(2, '0')} of ${String(projects.length).padStart(2, '0')}`
              : `${String(projects.length).padStart(2, '0')} ${projects.length === 1 ? 'project' : 'projects'}`}
          </p>
        </div>
      </div>

      {/* Primary Filter Toolbar */}
      <div
        className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        role="region"
        aria-label="Filter projects"
      >
        {/* Left: Project Type Pills */}
        {projectTypes.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter by project type"
          >
            <button
              type="button"
              aria-pressed={selectedType === 'all'}
              onClick={() => handleTypeSelect('all')}
              className={`inline-flex min-h-9 cursor-pointer items-center gap-2 border px-3 font-mono text-[10px] font-bold uppercase tracking-[0.07em] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${
                selectedType === 'all'
                  ? 'border-[#f06445] bg-[#f06445] text-[#171717]'
                  : 'border-white/15 bg-[#1d1d1d] text-[#aaa7a1] hover:border-white/35 hover:text-[#f4f2ee]'
              }`}
            >
              <span>All</span>
              <span
                className={`text-[9px] ${
                  selectedType === 'all' ? 'text-[#171717]/75' : 'text-[#77736d]'
                }`}
              >
                {String(typeCounts.totalMatching).padStart(2, '0')}
              </span>
            </button>

            {projectTypes.map(({ key, label }) => {
              const isActive = selectedType === key;
              const count = typeCounts.counts.get(key) ?? 0;

              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isActive}
                  disabled={count === 0 && !isActive}
                  onClick={() => handleTypeSelect(isActive ? 'all' : key)}
                  className={`inline-flex min-h-9 cursor-pointer items-center gap-2 border px-3 font-mono text-[10px] font-bold uppercase tracking-[0.07em] transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${
                    isActive
                      ? 'border-[#f06445] bg-[#f06445] text-[#171717]'
                      : 'border-white/15 bg-[#1d1d1d] text-[#aaa7a1] hover:border-white/35 hover:text-[#f4f2ee]'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`text-[9px] ${
                      isActive ? 'text-[#171717]/75' : 'text-[#77736d]'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Right: Search + Tech Stack Drawer Toggle + Reset */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[210px] flex-1 sm:w-64 sm:flex-initial">
            <Search
              size={14}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#77736d]"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects or technologies"
              className="h-9 w-full border border-white/15 bg-[#1c1c1b] pl-9 pr-8 text-xs text-[#f4f2ee] placeholder:text-[#77736d] transition-colors focus:border-[#f06445] focus:outline-none"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#85817b] hover:text-white"
              >
                <X size={13} aria-hidden="true" />
              </button>
            )}
          </div>

          {techGroups.length > 0 && (
            <button
              type="button"
              aria-expanded={stackOpen}
              aria-controls="tech-stack-filter-panel"
              onClick={() => setStackOpen((prev) => !prev)}
              className={`inline-flex h-9 cursor-pointer items-center gap-2 border px-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.07em] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${
                stackOpen || selectedTechs.length > 0
                  ? 'border-[#f06445]/70 bg-[#f06445]/10 text-[#f4f2ee]'
                  : 'border-white/15 bg-[#1c1c1b] text-[#aaa7a1] hover:border-white/35 hover:text-[#f4f2ee]'
              }`}
            >
              <SlidersHorizontal size={13} aria-hidden="true" className="text-[#f06445]" />
              <span>Stack &amp; Libraries</span>
              {selectedTechs.length > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center bg-[#f06445] px-1 font-mono text-[9px] font-extrabold text-[#171717]">
                  {selectedTechs.length}
                </span>
              )}
              <ChevronDown
                size={13}
                aria-hidden="true"
                className={`transition-transform duration-200 ${
                  stackOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 border border-white/10 px-3 font-mono text-[10px] uppercase tracking-[0.07em] text-[#9c9b98] transition-colors hover:border-[#f06445]/50 hover:text-[#f06445] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445]"
            >
              <RotateCcw size={12} aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Expandable Tech Stack & Libraries Panel */}
      {stackOpen && techGroups.length > 0 && (
        <div
          id="tech-stack-filter-panel"
          className="mt-4 border border-white/15 bg-[#212120] p-5 sm:p-6"
        >
          <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f06445]">
              <Layers3 size={14} aria-hidden="true" />
              <span>Filter by technology, library, or tool (matches all selected)</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[200px] flex-1 sm:w-60 sm:flex-initial">
                <Search
                  size={13}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#77736d]"
                />
                <input
                  type="search"
                  value={techFilterInput}
                  onChange={(event) => setTechFilterInput(event.target.value)}
                  placeholder="Find a technology..."
                  aria-label="Filter technologies, libraries, and tools"
                  className="h-8 w-full border border-white/15 bg-[#1a1a19] pl-8 pr-7 text-[11px] text-[#f4f2ee] placeholder:text-[#77736d] transition-colors focus:border-[#f06445] focus:outline-none"
                />
                {techFilterInput && (
                  <button
                    type="button"
                    onClick={() => setTechFilterInput('')}
                    aria-label="Clear technology filter"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#85817b] hover:text-white"
                  >
                    <X size={12} aria-hidden="true" />
                  </button>
                )}
              </div>

              {selectedTechs.length > 0 && (
                <button
                  type="button"
                  onClick={() => updateUrl({ tech: [] })}
                  className="cursor-pointer font-mono text-[9px] uppercase tracking-[0.08em] text-[#9c9b98] transition-colors hover:text-[#f06445]"
                >
                  Clear stack ({selectedTechs.length})
                </button>
              )}
            </div>
          </div>

          {visibleTechGroups.length === 0 ? (
            <p className="m-0 py-4 text-xs text-[#9c9b98]">
              No technologies or libraries match &ldquo;{techFilterInput.trim()}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleTechGroups.map((group) => (
                <div key={group.name} className="min-w-0">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="m-0 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#85817b]">
                      {group.name}
                    </h3>

                    {!normalizedTechQuery &&
                      (group.hiddenCount > 0 || group.isExpanded) && (
                        <button
                          type="button"
                          onClick={() => toggleGroupExpand(group.name)}
                          className="cursor-pointer font-mono text-[9px] uppercase tracking-[0.06em] text-[#f06445] transition-colors hover:text-[#ff795a]"
                        >
                          {group.isExpanded
                            ? 'Show less'
                            : `+${group.hiddenCount} more`}
                        </button>
                      )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map(({ key, label }) => {
                      const isSelected = selectedTechs.includes(key);
                      const count = techCounts.get(key) ?? 0;

                      return (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={isSelected}
                          disabled={count === 0 && !isSelected}
                          onClick={() => handleTechToggle(key)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] transition-all duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f06445] ${
                            isSelected
                              ? 'border-[#f06445] bg-[#f06445] font-bold text-[#171717]'
                              : 'border-white/10 bg-[#1a1a19] text-[#c5c2bc] hover:border-[#f06445]/50 hover:text-white'
                          }`}
                        >
                          <span>{label}</span>
                          <span
                            className={`text-[9px] ${
                              isSelected ? 'text-[#171717]/75' : 'text-[#625e58]'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Active Filter Chips Strip */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#77736d]">
            Active:
          </span>

          {selectedType !== 'all' && (
            <button
              type="button"
              onClick={() => handleTypeSelect('all')}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#f06445]/40 bg-[#f06445]/10 px-2.5 py-1 font-mono text-[10px] text-[#f4f2ee] transition-colors hover:border-[#f06445]"
            >
              <span>Type: {formatTypeLabel(selectedType)}</span>
              <X size={11} aria-hidden="true" className="text-[#f06445]" />
            </button>
          )}

          {selectedTechs.map((techKey) => (
            <button
              key={techKey}
              type="button"
              onClick={() => handleTechToggle(techKey)}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#f06445]/40 bg-[#f06445]/10 px-2.5 py-1 font-mono text-[10px] text-[#f4f2ee] transition-colors hover:border-[#f06445]"
            >
              <span>Tech: {techLabelByKey.get(techKey) || techKey}</span>
              <X size={11} aria-hidden="true" className="text-[#f06445]" />
            </button>
          ))}

          {normalizedQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#f06445]/40 bg-[#f06445]/10 px-2.5 py-1 font-mono text-[10px] text-[#f4f2ee] transition-colors hover:border-[#f06445]"
            >
              <span>Search: &ldquo;{searchInput.trim()}&rdquo;</span>
              <X size={11} aria-hidden="true" className="text-[#f06445]" />
            </button>
          )}
        </div>
      )}

      {/* Filtered Project Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="mt-8 flex min-h-[300px] flex-col items-start justify-center border border-white/10 bg-[#20201f] p-8 sm:p-12">
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#f06445]">
            No matching projects
          </p>
          <h3 className="m-0 text-[clamp(24px,3.5vw,38px)] font-bold leading-tight tracking-[-0.04em] text-[#f4f2ee]">
            No projects match that exact combination.
          </h3>
          <p className="mb-0 mt-3 max-w-[460px] text-sm leading-relaxed text-[#9c9b98]">
            Try removing one of the technology filters or broadening your search
            query.
          </p>
          <button
            type="button"
            onClick={handleResetAll}
            className="mt-7 inline-flex min-h-11 cursor-pointer items-center gap-2 bg-[#f06445] px-5 font-mono text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#171717] transition-all duration-200 hover:bg-[#ff7654] active:scale-[0.98]"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 pt-8 max-[760px]:grid-cols-1 max-[760px]:gap-y-9">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
