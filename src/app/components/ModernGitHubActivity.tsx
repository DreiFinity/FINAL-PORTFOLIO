import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  Calendar,
  ExternalLink,
  Flame,
  FolderGit2,
  GitCommitHorizontal,
  Github,
  RefreshCw,
} from 'lucide-react';
import {
  GITHUB_USERNAME,
  fetchGithubOverview,
  formatRelativeTime,
  getLanguageColor,
  type ContributionDay,
  type GithubOverviewData,
} from '../lib/github';

const LEVEL_CLASSES: Record<ContributionDay['level'], string> = {
  0: 'bg-white/[0.06] border-white/[0.06]',
  1: 'bg-purple-500/35 border-purple-400/30',
  2: 'bg-purple-500/60 border-purple-400/45',
  3: 'bg-fuchsia-500/80 border-fuchsia-400/60',
  4: 'bg-cyan-400 border-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.45)]',
};

const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatFullDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3) return dateStr;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function ModernGitHubActivity() {
  const [data, setData] = useState<GithubOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const loadData = async (force = false) => {
    if (force) setRefreshing(true);
    else setLoading(true);
    try {
      const overview = await fetchGithubOverview(GITHUB_USERNAME, force);
      setData(overview);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData(false);
  }, []);

  // Group daily contribution cells into 7-day columns for the heatmap grid
  const { weeks, monthLabels } = useMemo(() => {
    if (!data?.contributions.length) {
      return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { col: number; label: string }[] };
    }

    const sorted = [...data.contributions].sort((a, b) => a.date.localeCompare(b.date));
    const firstDateParts = sorted[0].date.split('-').map(Number);
    const firstDayOfWeek = new Date(
      firstDateParts[0],
      firstDateParts[1] - 1,
      firstDateParts[2]
    ).getDay();

    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: firstDayOfWeek }, () => null),
      ...sorted,
    ];

    const groupedWeeks: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      groupedWeeks.push(slice);
    }

    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    groupedWeeks.forEach((week, colIdx) => {
      const firstReal = week.find((d) => d !== null);
      if (!firstReal) return;
      const month = Number(firstReal.date.split('-')[1]) - 1;
      if (month !== lastMonth) {
        if (labels.length === 0 || colIdx - labels[labels.length - 1].col >= 3) {
          labels.push({ col: colIdx, label: MONTH_SHORT[month] ?? '' });
        }
        lastMonth = month;
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [data]);

  const statCards = [
    {
      label: 'Contributions (12 mo)',
      value: data ? data.totalContributions.toLocaleString() : '—',
      icon: Activity,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      label: 'Public Repositories',
      value: data ? data.publicRepos.toLocaleString() : '—',
      icon: FolderGit2,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'Active Coding Days',
      value: data ? data.activeDays.toLocaleString() : '—',
      icon: Calendar,
      gradient: 'from-emerald-500 to-teal-500',
    },
    {
      label: 'Longest Streak',
      value: data ? `${data.longestStreak}d` : '—',
      icon: Flame,
      gradient: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <section id="github" className="relative py-28 overflow-hidden bg-transparent">
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-sm font-semibold mb-4">
            <Github className="w-4 h-4" />
            Live Engineering Activity
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              GitHub Activity &amp; Commits
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Live contribution history and recent commits pulled directly from{' '}
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
            >
              @{GITHUB_USERNAME}
            </a>
            .
          </p>
        </motion.div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    {stat.label}
                  </span>
                  <div className={`p-2 rounded-xl bg-gradient-to-br ${stat.gradient} text-white`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                {loading ? (
                  <div className="h-8 w-20 rounded-lg bg-white/10 animate-pulse" />
                ) : (
                  <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Contribution Heatmap Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 mb-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                Contribution Calendar
              </h3>
              <p className="text-xs text-gray-400 mt-1 min-h-[1rem]">
                {hoveredDay ? (
                  <>
                    <span className="text-cyan-300 font-semibold">
                      {hoveredDay.count} {hoveredDay.count === 1 ? 'contribution' : 'contributions'}
                    </span>{' '}
                    on {formatFullDate(hoveredDay.date)}
                  </>
                ) : (
                  'Hover over any day to inspect contribution counts over the past 12 months'
                )}
              </p>
            </div>

            <div className="flex items-center gap-4">
              {/* Intensity Legend */}
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-400">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className={`w-3 h-3 rounded-[3px] border ${LEVEL_CLASSES[lvl]}`}
                  />
                ))}
                <span>More</span>
              </div>

              <button
                type="button"
                onClick={() => loadData(true)}
                disabled={refreshing}
                aria-label="Refresh GitHub activity"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </div>

          {loading ? (
            <div className="h-32 rounded-2xl bg-white/5 animate-pulse" />
          ) : weeks.length > 0 ? (
            <div className="overflow-x-auto pb-2">
              <div className="inline-block min-w-full">
                {/* Month Labels */}
                <div className="relative h-5 mb-1.5 ml-8 text-[11px] text-gray-400">
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.col}`}
                      className="absolute top-0"
                      style={{ left: `${m.col * 15}px` }}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                {/* Grid */}
                <div className="flex gap-2">
                  <div className="flex flex-col justify-between py-0.5 text-[10px] text-gray-500 w-6 shrink-0">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                  </div>

                  <div className="flex gap-[3px]">
                    {weeks.map((week, colIdx) => (
                      <div key={colIdx} className="flex flex-col gap-[3px]">
                        {week.map((day, rowIdx) =>
                          day ? (
                            <button
                              key={day.date}
                              type="button"
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              onFocus={() => setHoveredDay(day)}
                              onBlur={() => setHoveredDay(null)}
                              title={`${day.count} contributions on ${formatFullDate(day.date)}`}
                              className={`w-3 h-3 rounded-[3px] border transition-transform hover:scale-125 focus:scale-125 focus:outline-none ${LEVEL_CLASSES[day.level]}`}
                            />
                          ) : (
                            <span key={`empty-${colIdx}-${rowIdx}`} className="w-3 h-3" />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-400 py-6 text-center">
              Contribution graph temporarily unavailable. Visit{' '}
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 underline"
              >
                github.com/{GITHUB_USERNAME}
              </a>{' '}
              directly.
            </p>
          )}
        </motion.div>

        {/* Recent Commits + Languages */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <GitCommitHorizontal className="w-5 h-5 text-purple-400" />
                Recent Public Commits
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Latest commits across public repositories (private repositories are hidden by GitHub)
              </p>
            </div>

            {/* Top Languages */}
            {data && data.topLanguages.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {data.topLanguages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: getLanguageColor(lang.name) }}
                    />
                    {lang.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="h-20 rounded-2xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : data && data.recentCommits.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {data.recentCommits.map((commit) => (
                <a
                  key={commit.sha}
                  href={commit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-2xl bg-slate-950/50 border border-white/10 hover:border-purple-400/40 hover:bg-white/[0.06] transition-all flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium text-gray-100 group-hover:text-white line-clamp-2 leading-snug">
                      {commit.message}
                    </p>
                    <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-cyan-300 shrink-0 mt-0.5 transition-colors" />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-purple-500/15 border border-purple-500/25 text-purple-300 font-medium">
                        {commit.repoName}
                      </span>
                      <code className="px-1.5 py-0.5 rounded bg-white/5 text-cyan-300 font-mono text-[11px]">
                        {commit.shortSha}
                      </code>
                    </div>
                    <span>{formatRelativeTime(commit.date)}</span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-sm text-gray-400">
              No recent public commits available right now. Check out{' '}
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 underline"
              >
                @{GITHUB_USERNAME}
              </a>{' '}
              on GitHub.
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
